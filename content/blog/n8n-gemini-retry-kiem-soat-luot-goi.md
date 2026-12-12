Một workflow nhìn như chỉ có một bước gọi Gemini vẫn có thể tạo nhiều lượt gọi khi webhook được gửi lại, execution retry hoặc node tự thử thêm. Cần đếm theo ý định nghiệp vụ và theo lần gọi provider, thay vì chỉ nhìn số execution thành công.

## 1. Vẽ các tầng có thể retry

Ví dụ workflow đề xuất:

```text
Webhook → kiểm tra event ID → đặt trước job
        → gọi Gemini trong ngân sách lần thử
        → kiểm tra đầu ra → lưu kết quả → trả trạng thái
```

Bên gửi webhook, lớp workflow và client gọi model có thể có chính sách thử lại riêng. Ghi tổng ngân sách cho cả lượt xử lý, rồi kiểm tra cấu hình của từng tầng trong phiên bản đang dùng.

Đây là thiết kế mẫu, không phải workflow đã chạy trong Carevia hoặc S2G. [Tài liệu n8n](https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose.md) là điểm bắt đầu để đối chiếu môi trường tự host.

## 2. Dùng ID sự kiện để nhận diện lần gửi lại

Lưu một khóa gắn với tenant, loại sự kiện và event ID đáng tin cậy từ bên gửi. Nếu cùng sự kiện đến lần nữa, trả trạng thái job cũ hoặc kết quả đã lưu theo hợp đồng. Bước kiểm tra rồi tạo job cần nguyên tử.

Không dùng riêng nội dung prompt làm ID: hai người có thể gửi cùng nội dung, còn một sự kiện có thể được serialize khác nhau. Nếu không có ID từ bên gửi, thiết kế khóa của ứng dụng và phạm vi giữ khóa rõ ràng.

## 3. Phân loại lỗi trước khi thử thêm

| Nhóm lỗi | Quyết định cần chốt |
| --- | --- |
| Input không hợp lệ | Trả lỗi có thể sửa, không gọi lại cùng dữ liệu mãi |
| Quyền hoặc credential | Dừng và kiểm tra cấu hình |
| Tạm thời / giới hạn provider | Thử lại có giới hạn và theo hướng dẫn provider |
| JSON đúng nhưng sai nghiệp vụ | Chuyển cần duyệt hoặc một nhánh sửa có ngân sách riêng |

[Gemini structured output](https://ai.google.dev/gemini-api/docs/structured-output) không thay thế validation nghiệp vụ. Việc gọi thêm model để sửa kết quả cũng phải được tính vào số lần thử.

## 4. Thử bằng dịch vụ giả trước

Cho mock trả lỗi một lần rồi thành công, lỗi liên tục, timeout và một response bị mất sau khi đã xử lý. Kiểm tra số lần gọi, trạng thái job và việc lưu kết quả. Những ca này giúp phát hiện retry chồng mà chưa cần tiêu tiền API.

## 5. Lưu usage theo từng lần gọi

Ghi request ID nội bộ, event ID, model, attempt, trạng thái và usage nếu có. Đừng export workflow kèm credential để minh họa bài viết. Đọc [ngân sách API AI](/blog/quota-request-token-ngan-sach-api-ai) và [tool idempotency](/blog/ai-tool-timeout-huy-tac-vu-idempotency) trước khi bật tự động thử lại cho các hành động có tác dụng phụ.
