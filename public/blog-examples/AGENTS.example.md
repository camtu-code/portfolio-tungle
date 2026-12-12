# Mẫu hướng dẫn coding agent cho repo Next.js

Điều chỉnh đường dẫn, lệnh và phạm vi theo repo thật trước khi sử dụng.

## Bắt đầu

- Đọc package.json để xác định phiên bản framework và các script hiện có.
- Đọc tài liệu khớp phiên bản đang cài. Kiểm tra đường dẫn tài liệu cục bộ trước khi dùng.
- Xem git status và giữ nguyên các thay đổi có sẵn ngoài phạm vi task.

## Phạm vi

- Ghi rõ hành vi người dùng cần đạt và tiêu chí chấp nhận.
- Đọc luồng dữ liệu và quyền truy cập trước khi sửa.
- Giữ bí mật, tệp .env và dữ liệu riêng ngoài output, log và commit.
- Với thay đổi nhiều phần, giữ các bước đủ nhỏ để review và phục hồi.

## Xác nhận

- Chạy lệnh phù hợp thực sự có trong repo; không tự giả định có npm test.
- Kiểm tra đường thành công, lỗi và phần liên quan bị ảnh hưởng.
- Báo file thay đổi, kết quả kiểm tra và giới hạn còn lại.
- Chỉ báo đã deploy khi có deployment thực sự hoàn tất.
