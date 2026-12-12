Một model tải được chưa chắc phù hợp với công việc đang làm trên MacBook Air M1. Lựa chọn cần dựa trên RAM, context, chất lượng đầu ra và các ứng dụng chạy cùng lúc. Bài này hướng dẫn tự đo; không có benchmark trên máy của tác giả hoặc một model được khẳng định nhanh nhất.

## 1. Ghi cấu hình trước khi thử

[Tài liệu Ollama trên macOS](https://docs.ollama.com/macos) nêu điều kiện hệ điều hành và hỗ trợ Apple M series. Kiểm tra máy của bạn trước khi cài. Sau đó ghi RAM, macOS, phiên bản Ollama, model tag/quantization và tác vụ cần xử lý.

Đừng suy ra dung lượng RAM cần dùng chỉ từ kích thước tệp tải xuống. Theo dõi bộ nhớ thực trong lúc chạy, nhất là khi mở IDE, browser và container cùng lúc.

## 2. Bắt đầu với một tác vụ nhỏ có đáp án đối chiếu

Chọn một đoạn tài liệu giả và một yêu cầu rõ: trích ba trường có trong đoạn, hoặc trả lời một câu có nguồn. Giữ prompt và dữ liệu cố định khi so model. Không dùng tài liệu riêng làm đầu vào benchmark đầu tiên.

Sau khi đã cài một model phù hợp, có thể gọi API local bằng mẫu dưới đây. Thay tên placeholder bằng model thực sự đã cài:

```bash
curl http://localhost:11434/api/generate \
  -H 'Content-Type: application/json' \
  -d '{"model":"YOUR_INSTALLED_MODEL","prompt":"Trả lời: 2 + 3 bằng bao nhiêu?","stream":false}'
```

Đối chiếu [API generate](https://docs.ollama.com/api/generate) với phiên bản đang dùng. Ví dụ chỉ kiểm tra đường gọi local; không phải phép đo đủ cho tác vụ tài liệu dài.

## 3. Tách lượt tải model và lượt đã sẵn sàng

Ghi riêng lượt đầu sau khi model chưa nằm trong bộ nhớ và các lượt tiếp theo. Quan sát thời gian toàn request, thời gian nạp, số token đầu vào/đầu ra và bộ nhớ cao nhất. Một câu trả lời ngắn có thể che chi phí của prompt dài.

Tải [bảng ghi benchmark CSV](/blog-examples/local-ai-benchmark.csv). Các ô đo được để trống; chỉ điền sau khi chạy trên cấu hình của bạn. Nếu đổi context hoặc số tác vụ đồng thời, đánh dấu thành một điều kiện thử khác.

## 4. Chất lượng là điều kiện chọn, không phải phần trang trí

Một model trả lời nhanh nhưng bỏ trường hoặc bịa dữ liệu có thể không phù hợp để xử lý tài liệu. Ghi cả tỷ lệ ca đạt tiêu chí và các lỗi cần người kiểm tra. Nếu máy bị áp lực bộ nhớ, giảm công việc đồng thời hoặc thử cấu hình nhỏ hơn rồi đo lại.

## 5. Chọn theo môi trường sử dụng

Kiểm tra model có thực sự chạy local hay sử dụng dịch vụ ngoài, và ứng dụng bao quanh có gửi dữ liệu đi đâu không. Địa chỉ gọi local không thay thế việc kiểm tra toàn bộ đường xử lý.

Đọc [local LLM hay Gemini API](/blog/local-llm-hay-gemini-api) để so sánh cùng một tác vụ, và [ngân sách RAM cho Docker trên M1](/blog/orbstack-docker-m1-ngan-sach-ram) nếu môi trường dev đang chạy nhiều dịch vụ.
