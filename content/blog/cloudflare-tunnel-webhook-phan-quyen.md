Một webhook gọi tới được chưa chứng minh nó chỉ nhận request hợp lệ. Khi dùng Tunnel, hãy tách hai câu hỏi: request có đến đúng origin không, và ứng dụng có xác định đúng người hoặc dịch vụ được phép gọi không?

## 1. Chọn đúng loại đường truy cập

[Cloudflare Tunnel cho ứng dụng public](https://developers.cloudflare.com/tunnel/) là nguồn cần đối chiếu khi xuất bản một API hoặc web service. Đừng lấy cấu hình private network làm giả định rằng một webhook public sẽ tự có chính sách xác thực phù hợp.

Lập bảng nhỏ gồm hostname, service origin, người gọi và phương thức xác thực. Tách giao diện quản trị khỏi endpoint nhận sự kiện nếu hai nhóm người gọi có nhu cầu khác nhau.

## 2. Kiểm tra kết nối trước, kiểm tra quyền sau

Một chuỗi quan sát đề xuất:

```text
DNS/hostname → tunnel kết nối → origin trả lời
             → endpoint đúng → xác thực request
             → validation → xử lý sự kiện
```

Thử một health endpoint có nội dung tối thiểu để chẩn đoán đường mạng. Không dùng endpoint ghi dữ liệu hoặc gửi thông báo thật làm phép thử kết nối lặp đi lặp lại.

Nếu có lỗi TLS tới origin, kiểm tra hostname, certificate và cấu hình tương ứng. Đừng biến việc bỏ kiểm tra certificate thành cấu hình mặc định chỉ để làm thông báo lỗi biến mất.

## 3. Phân biệt trình duyệt với dịch vụ gọi webhook

Giao diện quản trị có thể dùng luồng đăng nhập tương tác. Một dịch vụ gửi webhook thường cần cơ chế máy gọi mà nó hỗ trợ: chữ ký, token hoặc một hình thức xác thực khác. Một trang yêu cầu đăng nhập không tự tương thích với mọi nhà cung cấp webhook.

Với chữ ký, đối chiếu tài liệu bên gửi: thuật toán, byte body dùng để tính, header, timestamp và cách kiểm tra request lặp. Không tự sáng tạo tên header rồi coi đó là chuẩn của dịch vụ.

## 4. Thử request không hợp lệ có chủ đích

Kiểm tra request hợp lệ, thiếu xác thực, chữ ký sai, body bị sửa và sự kiện được gửi lại. Ngoài mã HTTP, quan sát database hoặc sổ tác vụ để biết có thực hiện tác dụng phụ hay chưa.

Giới hạn kích thước payload và tốc độ nhận ở lớp phù hợp. Nếu trả thành công trước khi xử lý xong, cần một cơ chế lưu nhận bền vững để lỗi worker không làm sự kiện mất dấu.

## 5. Ghi URL vận hành cùng chính sách

Khi đổi hostname hoặc đường dẫn, cập nhật bên gửi và kiểm tra lại cơ chế xác thực. Với n8n, còn phải xác nhận webhook URL được sinh đúng sau reverse proxy theo [hướng dẫn cấu hình n8n](https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose.md).

Đọc tiếp [workflow n8n gọi Gemini có retry](/blog/n8n-gemini-retry-kiem-soat-luot-goi). Bài này là khung thiết kế và thử nghiệm, không phải bằng chứng hệ thống hiện tại đã triển khai Tunnel.
