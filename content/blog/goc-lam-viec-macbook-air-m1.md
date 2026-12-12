Một góc làm việc hữu ích cần giúp bắt đầu đúng việc và tìm lại ngữ cảnh khi quay về. Với MacBook Air M1, bài này đề xuất cách sắp xếp môi trường học và code theo tác vụ. Đây là phương án tham khảo, không phải danh sách thiết bị hay thói quen cá nhân đã được tác giả xác nhận.

## 1. Tách ba ngữ cảnh trên màn hình

Chuẩn bị một khu vực để code, một khu vực xem ứng dụng và một nơi đọc tài liệu/ghi chú. Có thể dùng cửa sổ hoặc desktop ảo theo cách bạn quen; không cần mua thêm thiết bị chỉ để làm đúng một sơ đồ bố trí.

Giữ ít tab đang phục vụ task hiện tại. Khi chuyển sang dự án khác, lưu các URL cần thiết vào ghi chú thay vì để mọi repo và dịch vụ chạy suốt buổi.

## 2. Tạo một ghi chú bắt đầu phiên làm việc

```text
Hôm nay cần hoàn thành:
Repo và nhánh:
Lệnh chạy cần dùng:
Một ca kiểm tra kết quả:
Điểm còn chưa hiểu:
Bước tiếp theo nếu phải dừng giữa chừng:
```

Mẫu này giúp quay lại sau giờ học hoặc một việc khác mà không mất công đoán mình đang làm tới đâu. Nếu có thay đổi cấu hình quan trọng, ghi đường dẫn tài liệu và ngày cập nhật.

## 3. Chọn dịch vụ chạy cùng task

Một phiên sửa giao diện có thể chưa cần worker AI hoặc database của dự án khác. Giữ cách khởi động theo từng repo và kiểm tra phụ thuộc trước khi tắt một dịch vụ đang được dùng.

Nếu đang chạy container, [bài ngân sách RAM trên M1](/blog/orbstack-docker-m1-ngan-sach-ram) hướng dẫn quan sát tài nguyên. Không có con số trong bài này để khẳng định máy của bạn chạy được bao nhiêu dịch vụ cùng lúc.

## 4. Giữ ranh giới giữa cấu hình chung và bí mật

Lưu lệnh, phiên bản và file mẫu trong repo; giữ secret ở nơi phù hợp. Một bản `.env.example` có tên biến và mô tả thường đủ để người khác hiểu cần chuẩn bị gì mà không cần xem khóa thật.

Khi chụp góc làm việc hoặc quay demo, kiểm tra cửa sổ terminal, thông báo và tab đang mở có chứa thông tin riêng không. Đây là việc chuẩn bị nội dung chia sẻ, không cần đưa toàn bộ desktop lên bài viết.

## 5. Kết thúc bằng một bước bàn giao cho chính mình

Ghi phần đã xong, kiểm tra đã chạy và việc tiếp theo. Nếu chưa xong, lưu một ví dụ tái hiện thay vì câu “mai sửa tiếp”. Một góc làm việc gọn có thể bắt đầu từ cách giữ ngữ cảnh, trước khi thay bàn phím hay màn hình.

Đọc [nhật ký quyết định khi làm đồ án](/blog/ghi-chep-do-an-sinh-vien-it) để nối ghi chú hằng buổi với chất liệu portfolio.
