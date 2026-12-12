Khi IDE, browser, database và worker AI chạy cùng lúc, chậm máy có thể đến từ tổng áp lực tài nguyên thay vì một container riêng lẻ. Với Mac M1, một cách thực hành hữu ích là tăng từng thành phần và ghi điều gì thay đổi trước khi chỉnh cấu hình.

## 1. Phân biệt tài nguyên host và container

Giới hạn cho môi trường Linux/container không giống RAM dành riêng cho một process trên macOS. Xem [settings OrbStack hiện hành](https://docs.orbstack.dev/settings) để biết công cụ đang quản lý tài nguyên thế nào. Khi dùng Docker, kiểm tra cả giới hạn container và số đo thực tế.

Không lấy một cấu hình từ máy khác làm mức tối ưu chung. Ghi rõ RAM máy, phiên bản công cụ và các dịch vụ chạy cùng lúc để lần sau còn đối chiếu.

## 2. Lập bảng ngân sách theo vai trò

| Thành phần | Điều cần quan sát |
| --- | --- |
| Web dev server | Compile, refresh, số tab sử dụng |
| Database | Bộ nhớ khi idle và lúc chạy truy vấn mẫu |
| Worker | Đỉnh RAM khi xử lý một công việc |
| IDE/browser | Số cửa sổ, extension và tab nặng |

Bảng này chưa có số RAM khuyến nghị. Điền số sau khi chạy workload đại diện, bao gồm cả lúc hai công việc chồng lên nhau.

## 3. Bật từng lớp và kiểm tra cùng thao tác

Đầu tiên chạy web một mình, sau đó thêm DB, rồi worker. Mỗi lần thực hiện cùng thao tác: mở một route, tải dữ liệu mẫu và chạy một job nhỏ. Quan sát Activity Monitor trên host cùng số đo container:

```bash
docker stats --no-stream
docker system df
```

Lệnh thứ hai quan sát dung lượng Docker, không phải RAM. Phân biệt áp lực bộ nhớ với ổ đĩa đầy, log phình hoặc image cũ trước khi chọn cách xử lý.

## 4. Đặt giới hạn kèm hành vi khi vượt

Nếu đặt memory limit cho worker, thử input đủ lớn để biết hệ thống phản hồi thế nào khi không xử lý được. Giao diện cần nhận trạng thái lỗi hoặc khả năng thử lại, thay vì treo mãi. Chừa phần tài nguyên cho host và những dịch vụ cần giữ hoạt động.

[Docker resource constraints](https://docs.docker.com/engine/containers/resource_constraints/) là nguồn tham khảo cho cơ chế giới hạn. Bài [Docker trên ARM](/blog/docker-vps-arm-toi-uu-tai-nguyen) có mẫu Compose nhỏ để bắt đầu kiểm tra cấu hình.

## 5. Chọn dịch vụ chạy khi cần

Một database cho dự án chưa làm hôm nay có thể không cần khởi động cùng cả môi trường. Giữ lệnh bật/tắt theo từng repo và ghi điều kiện phụ thuộc. Nếu thêm Ollama, đo riêng [workload local AI](/blog/ollama-macbook-air-m1-chon-model); bài này không có số liệu để kết luận OrbStack hoặc Docker nhanh hơn trên máy của bạn.
