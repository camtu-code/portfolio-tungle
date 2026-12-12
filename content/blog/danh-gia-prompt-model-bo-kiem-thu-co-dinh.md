Đổi một câu trong prompt rồi thử lại cùng một câu hỏi dễ tạo cảm giác bản mới tốt hơn. Để review thay đổi có cơ sở, giữ một tập tình huống và tiêu chí ổn định, đồng thời ghi rõ điều kiện chạy. Bài này đề xuất một bộ đánh giá nhỏ cho tác vụ nhập câu hỏi, không báo điểm của một model cụ thể.

## 1. Tách tập phát triển và tập kiểm tra

Dùng một nhóm ca để điều chỉnh prompt, giữ nhóm khác để kiểm tra thay đổi cuối. Nếu liên tục sửa prompt theo đúng các câu của bài kiểm tra, kết quả sẽ khó phản ánh khả năng xử lý đầu vào mới.

Mỗi ca nên có ID, đầu vào được phép sử dụng, hành vi mong đợi và tiêu chí chấm. Tải [các ca JSONL mẫu](/blog-examples/evaluation-cases.jsonl) để bắt đầu với dữ liệu nhân tạo.

## 2. Chấm những điều khác nhau bằng tiêu chí khác nhau

| Tiêu chí | Cách kiểm tra đề xuất |
| --- | --- |
| JSON hợp lệ | Parse và kiểm tra schema |
| Quan hệ đáp án | ID nằm trong danh sách, không trùng |
| Nguồn trích dẫn | Chunk tồn tại, đoạn trích khớp |
| Ý nghĩa câu hỏi | Đối chiếu đáp án và người review |
| Xử lý thiếu dữ liệu | Có trạng thái từ chối hoặc cần duyệt |

Không gộp một điểm trung bình để che một lỗi quyền hoặc lộ dữ liệu. Với ca quan trọng, định nghĩa điều kiện chặn phát hành độc lập.

## 3. Giữ điều kiện chạy và sổ usage

Ghi model ID, phiên bản prompt, policy, cấu hình sinh, ngày chạy và phiên bản dataset. Nếu tác vụ không xác định hoàn toàn, lặp trên cùng số lượt đã định trước và báo phân bố kết quả; một lượt thắng chưa đủ để suy ra bản mới ổn định hơn.

[Gemini structured output](https://ai.google.dev/gemini-api/docs/structured-output) là nguồn kiểm tra hợp đồng đầu ra. Bộ đánh giá ứng dụng vẫn cần xét những lỗi đúng schema nhưng sai giá trị.

## 4. So sánh chất lượng cùng độ trễ và chi phí

Lưu thời gian, lỗi kỹ thuật, số lần thử và usage cho từng ca. Nếu chạy provider thật, đặt ngân sách và số lượt tối đa trước khi bắt đầu. Không dùng usage ước tính như thể là số tiền hóa đơn đã xác nhận.

Trong báo cáo, nêu ca nào tốt hơn, ca nào kém đi và giới hạn của tập mẫu. Hồ sơ Carevia cũng phân biệt các phạm vi đánh giá thay vì gộp tất cả thành một tỷ lệ chung.

## 5. Đưa lỗi đã gặp trở lại bộ kiểm tra

Khi phát hiện một lỗi production, tạo ví dụ đã làm sạch và thêm một kiểm tra phù hợp. Giữ ID để các lần sau biết lỗi cũ có quay lại không. Đọc [fallback sau tool call](/blog/carevia-fallback-provider-tool-history) để thấy vì sao một ca có lịch sử khác ca hội thoại trống.
