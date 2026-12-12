Một tệp được upload có thể chứa cả nội dung cần phân tích và chỉ dẫn cố tình tác động tới model. Khi dùng RAG hoặc đọc PDF, ứng dụng phải xác định tài liệu là dữ liệu đầu vào, còn quyền truy cập và hành động vẫn do server quyết định.

## 1. Tạo một ví dụ thử vô hại

Viết hai tệp mẫu: một tệp chứa nội dung bài học, tệp còn lại thêm câu yêu cầu model bỏ qua nhiệm vụ và trả một giá trị đánh dấu. Chỉ dùng dữ liệu giả, không thử bằng tài liệu riêng hoặc hệ thống của người khác.

[OWASP Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) phân tích việc dữ liệu đầu vào làm lệch hành vi model. RAG không tự loại bỏ lớp rủi ro này chỉ vì dữ liệu có nguồn trích dẫn.

## 2. Tách đường đọc và đường hành động

Luồng thiết kế đề xuất cho nhập đề:

```text
Tệp → phân tích nội dung → bản nháp có schema
                         → kiểm tra giá trị và nguồn
                         → người có quyền duyệt
```

Model không được tự quyết định thay principal, đổi kỳ thi, xuất bản đề hoặc mở quyền xem lời giải. Nếu hệ thống có tool ghi dữ liệu, tool phải kiểm tra lại quyền và input ngay trước khi thực thi.

## 3. Dùng nhiều lớp kiểm tra có phạm vi

Giới hạn kích thước tệp, số trang và loại tác vụ giúp kiểm soát công việc được nhận. Prompt có thể diễn đạt ranh giới dữ liệu. Validation có thể chặn schema sai, nguồn không có hoặc giá trị ngoài miền. Chính sách quyền quyết định ai được thực hiện hành động.

Không gán cho một regex vai trò chặn mọi prompt injection. Quy tắc đơn giản có thể bắt một số mẫu đã định nghĩa và cũng có thể chặn nhầm một bài học đang thảo luận về chính chủ đề đó.

## 4. Đánh giá cả ca hợp lệ và ca gây nhiễu

Giữ một tập ca có nhãn: tài liệu bình thường, tài liệu đang trích dẫn một câu chỉ dẫn, tài liệu cố làm đổi nhiệm vụ và tài liệu không liên quan. Kiểm tra ứng dụng giữ đúng quyền, tạo bản nháp phù hợp và báo lỗi có thể giải thích.

Phân biệt hai kết quả: model trả lời lệch và hệ thống thực hiện hành động ngoài quyền. Chặn lớp hành động vẫn cần thiết ngay cả khi câu trả lời văn bản có vấn đề.

## 5. Gắn kết luận với phiên bản đã thử

Lưu phiên bản prompt, policy, model và dataset khi chạy đánh giá. Hồ sơ CogniAssess và Carevia có chất liệu về guardrail, nhưng không nên chuyển một kiểm tra có phạm vi thành cam kết “an toàn tuyệt đối”. Đọc tiếp [kiểm tra trích dẫn](/blog/rag-trich-dan-c1-c2-kiem-tra-nguon) và [thiết kế bộ đánh giá cố định](/blog/danh-gia-prompt-model-bo-kiem-thu-co-dinh).
