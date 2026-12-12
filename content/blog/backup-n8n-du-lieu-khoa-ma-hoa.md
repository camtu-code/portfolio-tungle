Export một workflow giúp giữ cấu trúc xử lý, nhưng chưa đủ để kết luận có thể dựng lại instance sau khi mất máy. Kế hoạch backup cần xác định dữ liệu lưu ở đâu, credential được mã hóa bằng gì và các phiên bản nào phải khôi phục cùng nhau.

## 1. Lập danh mục trước khi sao chép

Với một lab n8n, ghi lại database hoặc volume đang dùng, cấu hình không chứa bí mật, phiên bản image, custom node nếu có và cách lưu encryption key. Tài liệu [encryption key của n8n](https://docs.n8n.io/hosting/configuration/configuration-examples/encryption-key/) giải thích vai trò khóa đối với credential.

Khóa cần được giữ ở nơi bảo mật độc lập với bản export workflow. Đừng đưa nó vào bài viết, Git hoặc log của một script backup chỉ để dễ tìm sau này.

## 2. Tạo bản sao nhất quán theo storage thực tế

Với database, dùng cách sao lưu phù hợp với engine và trạng thái ứng dụng. Nếu lab dùng SQLite trong volume, không mặc định một lần copy tệp lúc đang ghi là bản sao nhất quán. Chọn cách dừng ghi hoặc phương pháp backup được engine hỗ trợ.

Với file hoặc dữ liệu nhị phân ngoài database, kiểm tra chúng có nằm trong phạm vi sao lưu không. Ghi ID bộ backup để database, file và cấu hình có thể được đối chiếu cùng thời điểm.

## 3. Restore vào một môi trường riêng

Quy trình thử đề xuất:

```text
Tạo instance lab biệt lập
→ khôi phục dữ liệu và cấu hình phù hợp
→ cung cấp đúng khóa mã hóa
→ kiểm tra mở workflow
→ dùng credential giả hoặc sandbox
→ chạy một execution kiểm tra
```

Ngăn bản restore tự gửi email, gọi webhook production hoặc chạy lịch thật trước khi review. Việc mở được giao diện chưa chứng minh credential và dữ liệu phụ thuộc đã hoạt động.

## 4. Kiểm tra cả đường thất bại

Trong lab dữ liệu giả, thử thiếu khóa, sai phiên bản hoặc thiếu volume cần thiết để nhận biết triệu chứng. Ghi lỗi quan sát được và cách phân biệt chúng. Không thử thay khóa trực tiếp trên instance đang vận hành để “xem có sao không”.

Đánh giá restore bằng một luồng đã xác định: đọc input mẫu, xử lý, lưu output và kiểm tra không có tác vụ ngoài ý muốn. Chỉ báo thời gian khôi phục sau khi thực sự đo.

## 5. Giữ một nhật ký thử phục hồi

Ghi ngày thử, backup ID, phiên bản, kết quả và điều chưa kiểm tra. Tham khảo [hướng dẫn self-hosting n8n](https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose.md) cho cấu hình thực tế, rồi dùng [mẫu nhật ký sự cố](/blog-examples/incident-template.md) để lưu các bước phục hồi có thể lặp lại.

Bài này là checklist thực hành; chưa có kết quả restore n8n trên hạ tầng của tác giả để công bố.
