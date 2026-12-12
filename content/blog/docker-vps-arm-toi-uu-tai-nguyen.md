Một container chạy được trên laptop chưa đủ để kết luận nó sẽ chạy ổn trên VPS ARM. Trước khi tối ưu tốc độ, nên kiểm tra ba thứ dễ bị bỏ quên: kiến trúc image, ngân sách RAM và dung lượng log.

Các cấu hình dưới đây là ví dụ để thử trong môi trường riêng. Đây không phải bản cấu hình production của S2G hay một kết quả benchmark cho mọi VPS.

## 1. Kiểm tra kiến trúc của máy và image

[Docker giải thích](https://docs.docker.com/build/building/multi-platform/) rằng container vẫn phải tương thích với kiến trúc của host. Image nhiều nền tảng có thể chứa các biến thể riêng cho `linux/amd64` và `linux/arm64`; Docker chọn biến thể phù hợp khi pull.

Trên máy đích, có thể bắt đầu bằng:

```bash
uname -m
docker info --format '{{.Architecture}}'
docker buildx imagetools inspect node:22-alpine
```

Nếu host báo `aarch64`, hãy kiểm tra manifest có biến thể ARM64. Nếu image chỉ có AMD64, cần tìm bản tương thích hoặc đánh giá việc dùng giả lập; đừng thêm `platform: linux/amd64` rồi mặc định vấn đề đã được giải quyết.

Khi tự build ứng dụng cho một VPS ARM, ví dụ sau đẩy image ARM64 lên registry. Thay đường dẫn registry và tag bằng giá trị của bạn:

```bash
docker buildx build \
  --platform linux/arm64 \
  -t ghcr.io/your-account/your-app:arm64-demo \
  --push .
```

Hãy kiểm tra cả thư viện native như image processing, database driver hoặc gói ML. Base image đúng kiến trúc chưa chứng minh toàn bộ dependency sẽ chạy đúng.

## 2. Đặt ngân sách cho từng dịch vụ

Ví dụ Compose sau chạy một HTTP server Node nhỏ, giới hạn RAM và chỉ bind cổng vào loopback. Nó giúp kiểm tra cấu hình container trước khi thay bằng image ứng dụng của bạn:

```yaml
services:
  web:
    image: node:22-alpine
    init: true
    working_dir: /app
    command:
      - node
      - -e
      - >-
        require('node:http').createServer((req, res) => {
          res.end('ARM container is running');
        }).listen(3000, '0.0.0.0')
    ports:
      - "127.0.0.1:3000:3000"
    mem_limit: 512m
    cpus: 1.0
    restart: unless-stopped
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
```

Đối chiếu các thuộc tính với [Compose specification](https://docs.docker.com/reference/compose-file/services/) của phiên bản đang cài. `512m` là giá trị minh họa cho server nhỏ trong ví dụ, không phải mức RAM khuyến nghị cho Next.js, database hay worker AI.

Chừa tài nguyên cho hệ điều hành, reverse proxy và tác vụ backup. Giới hạn quá thấp có thể khiến dịch vụ bị dừng khi vượt bộ nhớ; giới hạn quá cao lại không bảo vệ được các dịch vụ khác.

## 3. Kiểm tra cấu hình rồi mới kiểm tra tải

Lưu nội dung trên vào `compose.yaml` trong thư mục thử nghiệm và chạy:

```bash
docker compose config --quiet
docker compose up -d
curl --fail http://127.0.0.1:3000
docker compose ps
docker stats --no-stream
docker system df
```

`config` giúp phát hiện lỗi cấu hình. `curl` xác nhận server trả lời trên host. `stats` và `system df` là điểm bắt đầu để quan sát tài nguyên; chúng chưa phải phép đo hiệu năng ứng dụng.

Để kiểm tra giới hạn đã áp dụng, lấy ID container từ `docker compose ps -q web`, rồi dùng `docker inspect` xem các trường `HostConfig.Memory`, `HostConfig.NanoCpus` và `HostConfig.LogConfig`.

## 4. Giới hạn log trước khi ổ đĩa đầy

Với logging driver `json-file`, Docker hỗ trợ `max-size` và `max-file` để xoay vòng log. Cấu hình mẫu giữ tối đa ba tệp log, mỗi tệp khoảng 10 MB, cho container đó. [Tài liệu JSON File logging driver](https://docs.docker.com/engine/logging/drivers/json-file/)

Đây chỉ là log của container. Bạn vẫn cần kiểm tra log reverse proxy, database, image cũ và dữ liệu upload. Đừng dùng thao tác dọn volume hàng loạt để chữa đầy ổ khi chưa biết volume nào đang chứa dữ liệu cần giữ.

## 5. Ghi kết quả để lần sau còn so sánh

Một ghi chú kiểm tra nên có cấu hình host, tag hoặc digest image, phiên bản Compose, workload đã chạy, RAM cao nhất quan sát được và lỗi xảy ra. Nếu thay cấu hình, giữ cùng workload để so sánh.

Khi ghép Next.js với backend, hãy kiểm tra riêng request web, background job và kết nối database. Một container khởi động thành công không chứng minh cả luồng nghiệp vụ đã hoạt động.

Nếu chưa có VPS, đọc trước [checklist Oracle Cloud Free Tier](/blog/oracle-cloud-free-tier-viet-nam). Nếu ứng dụng gọi model bên ngoài, ngân sách RAM mới là một phần: còn cần [kiểm soát chi phí API AI](/blog/kiem-soat-chi-phi-api-ai-carevia).
