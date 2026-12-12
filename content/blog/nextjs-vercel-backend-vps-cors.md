Đặt frontend trên Vercel và backend trên VPS là một lựa chọn có thể cân nhắc khi ứng dụng cần một process riêng. Phần dễ sai thường nằm ở URL theo môi trường, xác thực và đường request đi qua browser. Bài này là thiết kế mẫu, không thay cấu hình của portfolio hoặc các dự án đang chạy.

## 1. Chọn đường gọi API có chủ đích

Có hai phương án để so sánh: browser gọi thẳng backend, hoặc browser gọi endpoint cùng origin trong ứng dụng web rồi server web gọi backend. Phương án sau thêm một hop và trách nhiệm proxy; phương án đầu cần xử lý truy cập cross-origin trên browser.

Vẽ một request hoàn chỉnh từ người dùng đến tài nguyên. Xác định chỗ nào xác thực, nơi nào gắn principal và thông tin nào được chuyển tiếp. Không tin header nội bộ chỉ vì client tự gửi đúng tên.

## 2. Phân biệt cấu hình public và bí mật server

Theo [hướng dẫn environment variables của Next.js](https://nextjs.org/docs/app/guides/environment-variables), biến public dành cho browser có cách đưa vào bundle riêng. Chỉ đặt URL công khai hoặc giá trị được phép lộ vào cấu hình phía client; credential backend phải nằm ở lớp server phù hợp.

Một bảng cấu hình mẫu:

| Giá trị | Phạm vi đề xuất |
| --- | --- |
| URL API công khai | Browser khi gọi trực tiếp |
| URL dịch vụ nội bộ | Server web / backend |
| Khóa kết nối giữa dịch vụ | Secret phía server |
| URL callback đăng nhập | Cấu hình riêng từng môi trường |

Kiểm tra giá trị build-time và runtime theo cách deploy thực tế. Đổi một biến sau build chưa chắc đã thay được giá trị nằm trong JavaScript đã phát hành.

## 3. CORS không thay thế authorization

[MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) mô tả cơ chế browser kiểm soát truy cập cross-origin. Backend vẫn phải kiểm tra người dùng và tài nguyên cho mỗi request. Việc browser chặn đọc response không phải chính sách bảo vệ dữ liệu cho mọi loại client.

Nếu dùng credential cross-origin, đối chiếu origin được cho phép, cookie và cơ chế CSRF liên quan. Đừng chỉ thêm wildcard để làm lỗi trong console biến mất.

## 4. Kiểm tra cả preview và production

Thử request hợp lệ, chưa đăng nhập, hết phiên và origin ngoài danh sách. Với preview, xác nhận frontend không gọi nhầm backend thật hoặc tạo callback sai hostname. Kiểm tra network request và log metadata mà không in secret.

## 5. Chọn nơi chạy theo workload

Nếu có tác vụ dài hoặc WebSocket, đọc giới hạn của đúng [sản phẩm/runtime Vercel](https://vercel.com/docs/functions/limitations) và mô hình backend đang dùng trước khi triển khai. Đọc tiếp [process realtime riêng](/blog/websocket-process-rieng-s2g) và [tách database preview](/blog/vercel-preview-tach-database-production).
