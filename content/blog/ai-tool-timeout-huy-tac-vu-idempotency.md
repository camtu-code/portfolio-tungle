Người dùng chờ quá lâu rồi bấm thử lại. Nếu tool trước vẫn đang xử lý, hệ thống có thể tạo hai tác vụ cho cùng một ý định. Thiết kế công việc dài cần phân biệt thời gian chờ của giao diện, vòng đời xử lý và quyền ghi kết quả cuối cùng.

## 1. Dừng chờ khác với dừng xử lý

Một request bị timeout chưa chứng minh worker đã dừng. Tương tự, đóng tab chưa chứng minh dịch vụ upstream đã hủy tác vụ. Xác định riêng timeout ở client, gateway, worker và provider; ghi trạng thái nào được trả khi mỗi giới hạn bị chạm.

[MDN về AbortSignal.timeout](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static) giải thích signal hủy phía gọi. Cơ chế hủy ở backend hoặc provider cần được đối chiếu độc lập.

## 2. Dùng trạng thái job có thể kiểm tra

Ví dụ mô hình cho tác vụ tạo báo cáo:

```text
queued → running → succeeded
                ↘ failed
queued/running → cancel_requested → cancelled hoặc succeeded
```

Nhánh cuối thừa nhận tình huống yêu cầu hủy đến quá muộn: kết quả đã được commit. Đừng hứa hủy thành công ngay khi mới nhận yêu cầu. Server cần quyết định chuyển trạng thái bằng điều kiện hợp lệ và lưu mốc thời gian để truy vết.

## 3. Thiết kế khóa chống gọi lặp

Một hợp đồng minh họa:

```text
Khóa duy nhất: principal + operation + idempotency_key
Cùng khóa, cùng payload: trả lại job hiện có
Cùng khóa, khác payload: trả lỗi xung đột
Khóa mới: cân nhắc quota rồi tạo job trong giao dịch
```

Thời hạn giữ khóa phải phù hợp với tác vụ và khả năng người dùng thử lại. Một khóa đặt trong memory của một process không bảo đảm chống trùng khi có nhiều instance hoặc khi process khởi động lại.

## 4. Thử những tình huống đảo thứ tự

Giả lập hai request đến đồng thời, hủy sau khi worker hoàn tất, client mất mạng ngay sau khi server tạo job và worker bị dừng giữa chừng. Với mỗi ca, kiểm tra số tác vụ, trạng thái cuối và số lần tác dụng phụ thực sự xảy ra.

Nếu tác vụ gửi email hoặc ghi sang hệ thống khác, còn cần cơ chế đối soát riêng. Idempotency ở bước tạo job chưa chứng minh toàn bộ chuỗi bên ngoài chỉ thực hiện một lần.

## 5. Áp dụng vào tool calling có giới hạn

Mô tả tool nên cho biết nó trả job ID hay kết quả hoàn tất. Khi bọc qua MCP, đối chiếu [giao thức và SDK hiện hành](https://modelcontextprotocol.io/docs/learn/architecture), giữ mô hình nghiệp vụ độc lập với tên API giao thức. Đọc tiếp [quota và ngân sách request đồng thời](/blog/quota-request-token-ngan-sach-api-ai) trước khi bật retry nhiều tầng.
