Preview deploy rất tiện để review một thay đổi giao diện. Nhưng nếu nó nhận credential production, thao tác thử có thể chạm dữ liệu thật. Việc tách môi trường nên bao gồm database và các tác vụ bên ngoài, không chỉ khác tên URL.

## 1. Lập danh sách những thứ có thể ghi

Ngoài database, kiểm tra email, upload, hàng đợi, webhook, lịch chạy và API trả phí. Một preview dùng database riêng nhưng vẫn gửi email thật chưa phải môi trường thử biệt lập đầy đủ.

[Vercel environment variables](https://vercel.com/docs/environment-variables) là nguồn đối chiếu cách đặt cấu hình theo môi trường. Kiểm tra đúng scope và deployment đang chạy thay vì chỉ nhìn một file `.env` trên máy.

## 2. Dùng credential riêng và điều kiện từ chối sớm

Cấp quyền riêng cho môi trường review. Có thể thêm một bước kiểm tra tên database hoặc environment marker do hệ thống quản lý trước khi nhận request ghi. Marker là lớp phát hiện cấu hình sai, không thay thế credential và quyền thật.

Hợp đồng đề xuất:

```text
Preview phải dùng credential preview.
Khi kiểm tra danh tính DB không khớp cấu hình được phép:
  dừng khởi động hoặc từ chối tác vụ ghi.
Không tự chuyển sang DB production khi preview thiếu biến.
```

Đừng log toàn bộ connection string để chứng minh đang dùng đúng DB. Chỉ hiển thị nhãn môi trường đã kiểm tra và mã lỗi không chứa bí mật.

## 3. Tách dữ liệu mẫu khỏi bản sao dữ liệu người dùng

Dùng dataset nhân tạo cho phần lớn thao tác review. Nếu cần tái hiện lỗi từ dữ liệu thật, chuẩn bị một mẫu đã được cho phép và làm sạch, rồi kiểm tra dữ liệu nhạy cảm còn sót trong file hoặc lịch sử log.

Với migration, chọn quy trình cho đúng engine và môi trường. Một preview không nên tự áp schema vào database dùng chung chỉ vì script khởi động có sẵn lệnh migration.

## 4. Kiểm tra âm tính một cách cụ thể

Trong môi trường thử, bỏ biến cấu hình và xác nhận ứng dụng dừng đúng cách. Gửi một tác vụ ghi mẫu rồi kiểm tra nó chỉ xuất hiện ở nơi dự kiến. Với email hoặc webhook, dùng mock/sandbox và quan sát không có đường gửi production.

Kiểm tra cả tác vụ nền: chúng có thể khởi động khi deploy ngay cả khi chưa mở giao diện.

## 5. Ghi đường dọn dẹp và vòng đời

Xác định ai tạo dữ liệu preview, khi nào xóa và điều gì xảy ra với job chưa hoàn tất khi deployment bị gỡ. [Hướng dẫn biến môi trường Next.js](https://nextjs.org/docs/app/guides/environment-variables) giúp phân biệt cấu hình đưa vào bundle với cấu hình server.

Đọc tiếp [web Vercel và backend VPS](/blog/nextjs-vercel-backend-vps-cors) để kiểm tra toàn bộ đường gọi giữa hai môi trường.
