Một lỗi nhỏ trong dự án có thể trở thành chủ đề học tập đủ sâu nếu đi từ tái hiện đến kiểm tra cách sửa. Lịch dưới đây là một kế hoạch mẫu cho bảy buổi ngắn, không phải nhật ký một tuần đã diễn ra hoặc lịch nhắc việc tự động.

## 1. Chọn một lỗi đủ hẹp

Ví dụ phù hợp là JSON thiếu trường, trích dẫn trỏ sai đoạn hoặc một request bị thử lại ngoài dự kiến. Tránh chọn mục tiêu quá rộng như “hiểu hết agent” cho cùng một tuần. Viết đầu vào gây lỗi và kết quả mong đợi trước khi đọc thêm tài liệu.

Nếu lỗi cần dữ liệu riêng, tạo một ví dụ thay thế có cùng cấu trúc. Giữ việc học trong môi trường thử để có thể lặp lại và quan sát tự do.

## 2. Mỗi buổi có một đầu ra nhỏ

| Buổi | Việc chính | Đầu ra |
| --- | --- | --- |
| 1 | Tái hiện lỗi | Input mẫu và các bước |
| 2 | Đọc luồng dữ liệu | Sơ đồ các lớp liên quan |
| 3 | Đối chiếu tài liệu | Một giả thuyết có nguồn |
| 4 | Thử cách sửa nhỏ | Diff và ca trước/sau |
| 5 | Thử tình huống gần kề | Ca thiếu trường, lỗi và dữ liệu biên |
| 6 | Review giới hạn | Điều đã biết và chưa kiểm tra |
| 7 | Viết lại bài học | Một ghi chú có cách chạy lại |

Thời lượng và số buổi có thể đổi theo lịch học; điều cần giữ là một chuỗi có đầu vào và kết quả kiểm tra.

## 3. Dùng AI để kiểm tra giả thuyết

Nhờ agent chỉ ra những nơi có thể gây lỗi, rồi tự đối chiếu với source. Khi đề xuất một cách sửa, yêu cầu giải thích điều kiện nó đúng và một ca có thể làm nó thất bại. Không coi phần trả lời dài là bằng chứng giả thuyết đã đúng.

[Bài giao task nhỏ](/blog/ai-agent-task-nho-kiem-tra-hoi-quy) cung cấp mẫu tiêu chí chấp nhận. Nếu phải đổi prompt hoặc model, dùng [bộ tình huống cố định](/blog/danh-gia-prompt-model-bo-kiem-thu-co-dinh) để có cơ sở so sánh.

## 4. Giữ một phiên bản chưa sửa để đối chiếu

Lưu ca tái hiện và diff theo quy trình Git của repo. Một ví dụ cho thấy bản cũ lỗi và bản mới xử lý đúng có giá trị học tập hơn một file cuối cùng không còn dấu vết lý do thay đổi.

## 5. Kết thúc bằng điều có thể giải thích

Tự mô tả lỗi xuất hiện ở đâu, vì sao cách sửa phù hợp và giới hạn còn lại. Nếu còn thiếu bằng chứng, ghi nó thành bước tiếp theo. Kế hoạch này không hứa học xong AI trong một tuần; nó giúp biến một vấn đề nhỏ thành hiểu biết có thể kiểm tra.
