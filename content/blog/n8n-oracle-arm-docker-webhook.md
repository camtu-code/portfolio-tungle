Nếu đã có VPS ARM, n8n là một nhánh thử nghiệm để nối webhook, xử lý dữ liệu và gọi dịch vụ AI. Bài này hướng dẫn chuẩn bị một lab riêng với Docker; không có số đo tài nguyên hoặc cam kết rằng toàn bộ workflow sẽ miễn phí. Oracle, API model và các dịch vụ ngoài vẫn có hạn mức riêng.

## 1. Xác nhận image chạy được trên ARM

Kiểm tra kiến trúc máy và manifest của đúng image/tag định dùng:

```bash
uname -m
docker buildx imagetools inspect docker.n8n.io/n8nio/n8n:YOUR_PINNED_TAG
```

Thay `YOUR_PINNED_TAG` bằng phiên bản đã chọn từ nguồn phát hành. Tìm biến thể tương thích `linux/arm64` trước khi kéo image. Không suy ra một tag cụ thể hỗ trợ ARM chỉ vì image khác của cùng dự án có hỗ trợ.

Đối chiếu [hướng dẫn Compose hiện hành của n8n](https://docs.n8n.io/deploy/host-n8n/install-options/install-using-docker-compose.md). Bản đầy đủ có thể gồm các thành phần cho AI Assistant; hãy phân biệt nhu cầu chạy workflow cơ bản với sandbox hoặc thành phần mở rộng.

## 2. Dựng một lab không trùng dịch vụ hiện có

Tải [Compose khởi đầu](/blog-examples/n8n-lab.compose.yaml). Nó bind cổng vào loopback, có volume dữ liệu và yêu cầu cung cấp image cùng khóa mã hóa qua môi trường. Đây là mẫu lab để điều chỉnh, chưa phải cấu hình production đã được benchmark.

Chọn thư mục riêng, port không xung đột và không dùng database của dự án đang chạy. Lưu khóa mã hóa ngoài repository và giữ bản sao bảo mật cho việc phục hồi. Đọc [quy tắc encryption key của n8n](https://docs.n8n.io/hosting/configuration/configuration-examples/encryption-key/) trước khi thay đổi key.

## 3. Kiểm tra trước khi mở đường nhận webhook

```bash
docker compose -f n8n-lab.compose.yaml config --quiet
docker compose -f n8n-lab.compose.yaml up -d
docker compose -f n8n-lab.compose.yaml ps
docker stats --no-stream
```

Các lệnh cần môi trường được cấu hình như mô tả trong file mẫu. Khi truy cập từ xa, dùng đường truy cập quản trị đã bảo vệ hoặc SSH forwarding; cổng loopback không tự mở giao diện cho Internet.

## 4. Thử một workflow không gọi dịch vụ trả phí

Bắt đầu với webhook nhận dữ liệu giả, một bước chuyển đổi và response đơn giản. Ghi đúng URL ở trạng thái thử và trạng thái được bật theo phiên bản n8n đang dùng. Sau đó thử input thiếu trường, request lặp và instance khởi động lại.

Chỉ thêm Gemini sau khi biết workflow đơn giản chạy đúng. Khi đo RAM/CPU, ghi phiên bản, số execution và payload; không lấy tài nguyên lúc idle làm yêu cầu production.

## 5. Chuẩn bị đường phục hồi

Kiểm tra dữ liệu còn sau khi thay container trong lab, rồi thử restore vào một môi trường khác. Đọc [backup n8n](/blog/backup-n8n-du-lieu-khoa-ma-hoa) và [Cloudflare Tunnel cho webhook](/blog/cloudflare-tunnel-webhook-phan-quyen) trước khi nhận dữ liệu thật.
