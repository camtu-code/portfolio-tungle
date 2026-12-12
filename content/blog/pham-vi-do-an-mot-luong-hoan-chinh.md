Một đồ án có nhiều màn hình nhưng không hoàn tất được một thao tác có thể rất khó demo và giải thích. Chốt phạm vi bằng một luồng từ đầu đến cuối giúp biết việc nào cần làm trước, phần nào có thể để sau và cách kiểm tra kết quả.

## 1. Viết luồng bằng động từ của người dùng

Ví dụ một ứng dụng đề thi nhỏ: tạo bản nháp, sửa câu hỏi, xuất bản cho nhóm thử và nộp một bài làm. Nếu mục tiêu chỉ là kiểm tra chức năng nhập tài liệu, có thể thu hẹp hơn: chọn tệp mẫu, xem kết quả trích và duyệt bản nháp.

Đừng đặt tên công nghệ làm mục tiêu của luồng. “Dùng queue” chưa nói người dùng làm được gì; “nhận trạng thái khi tệp đang xử lý” giúp xác định lý do cần tác vụ nền.

## 2. Chốt điều kiện hoàn thành

Một mẫu quyết định phạm vi:

```text
Người dùng chính:
Một thao tác cần hoàn tất:
Input mẫu được phép dùng:
Kết quả có thể quan sát:
Một trạng thái lỗi phải xử lý:
Phần chưa làm trong phiên bản này:
```

Liệt kê phần chưa làm giúp không vô tình biến mỗi ý tưởng mới thành yêu cầu phải xong trước buổi demo.

## 3. Chọn công cụ theo phụ thuộc thật

Nếu chưa cần tải lớn, nhiều tenant hoặc workflow phức tạp, chưa có lý do mặc định phải thêm tất cả thành phần hạ tầng. Mỗi dịch vụ mới cần cấu hình, dữ liệu mẫu, cách kiểm tra và phương án khi nó không sẵn sàng.

Nếu dùng ưu đãi sinh viên, đọc [cách chọn Student Developer Pack](/blog/github-student-developer-pack-chon-uu-dai) để gắn công cụ với một đầu việc thay vì chọn theo danh sách có sẵn.

## 4. Chuẩn bị một bản demo có thể lặp lại

Giữ dữ liệu giả, bước reset và các thao tác cần trình bày. Thử một lần trên môi trường gần buổi demo, bao gồm đăng nhập và kết nối ngoài. Nếu cần trình bày bằng dữ liệu đã xử lý sẵn khi mất mạng, ghi rõ phần nào là bản lưu và phần nào đang chạy trực tiếp.

## 5. Mở rộng sau khi luồng đầu tiên đã có bằng chứng

Khi thêm định dạng tệp hoặc loại người dùng mới, dùng luồng cũ làm kiểm tra hồi quy. Đánh giá thời gian còn lại và rủi ro trước khi hứa thêm tính năng. Một backlog có thứ tự giúp bạn giữ ý tưởng mà không làm mất mục tiêu trước mắt.

Bài này là phương pháp lập phạm vi đề xuất. Đọc [dùng AI làm đồ án và tự giải thích](/blog/dung-ai-lam-do-an-tu-giai-thich) để nối kế hoạch với cách trình bày năng lực sau khi hoàn thành.
