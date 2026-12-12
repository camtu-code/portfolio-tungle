Một MVP nhập tài liệu có thể bắt đầu bằng một luồng nhỏ: chọn tệp, kiểm tra, xử lý và xem kết quả. Bài này đề xuất một bài tập dùng Antigravity hoặc coding agent tương tự để xây luồng đó. Đây không phải nhật ký benchmark hay tuyên bố một công cụ đã xây toàn bộ CogniAssess.

## 1. Chốt một lát cắt hoàn chỉnh

Chọn một định dạng tệp và một loại đầu ra. Ví dụ đầu tiên chỉ nhận một tệp mẫu nhỏ, trả về bản nháp câu hỏi và yêu cầu người dùng duyệt. Đưa hỗ trợ nhiều định dạng, phân quyền tổ chức và báo cáo vào backlog nếu chúng chưa cần để kiểm tra giả thuyết sản phẩm.

Trước khi giao việc, mô tả dữ liệu được phép dùng. Không cần đưa tài liệu riêng của người học vào một môi trường thử để chứng minh luồng upload hoạt động.

## 2. Viết task theo trạng thái giao diện

```text
Màn hình có các trạng thái:
- chưa chọn tệp;
- tệp không hợp lệ;
- đang xử lý;
- xử lý lỗi, có thể thử lại;
- có bản nháp, chưa xuất bản.

Đầu ra của agent: code, cách chạy, ca thử và giới hạn.
Mỗi lần chỉ sửa phần cần cho một luồng hoàn chỉnh.
```

Trạng thái “có bản nháp” cần khác “đã lưu” và “đã công khai”. Sự khác nhau này quan trọng hơn việc MVP có bao nhiêu màn hình.

## 3. Review từng lớp trước khi nối lại

Đọc component upload, endpoint xử lý, validation đầu ra rồi phần lưu dữ liệu. Nếu model trả lỗi, endpoint cần chuyển lỗi thành trạng thái người dùng hiểu được. Nếu người dùng bấm gửi hai lần, xác định có tạo hai công việc hay chỉ một.

[Tài liệu Antigravity](https://antigravity.google/docs/getting-started/) là nơi kiểm tra khả năng và cách dùng công cụ hiện hành. Bài tập này không phụ thuộc tên một nút giao diện hoặc một model cụ thể; hãy ghi phiên bản công cụ khi tự thực hiện.

## 4. Chuẩn bị ba ca demo

Thử một tệp đúng, một tệp sai và một lần dịch vụ xử lý không sẵn sàng. Với mỗi ca, lưu thao tác, kết quả mong đợi và cách quay lại trạng thái ban đầu. Nếu cần API trả phí, đặt giới hạn thử nghiệm trước khi chạy nhiều lần.

Chỉ ghi số lần phải sửa tay hoặc thời gian thực hiện sau khi có nhật ký. Một bài so sánh agent có ích cần cùng task, cùng điểm bắt đầu và cùng tiêu chí chấp nhận.

## 5. Kết thúc bằng một bản có thể đọc lại

Giữ diff theo từng bước và một bản chạy được trước khi mở rộng. Viết lại phần giải thích bằng lời của mình: dữ liệu đi đâu, lỗi được xử lý ở đâu và điều gì còn thiếu. Đó là cách biến việc dùng agent thành năng lực có thể trình bày.

Tham khảo [cách giao task nhỏ](/blog/ai-agent-task-nho-kiem-tra-hoi-quy) và [phân biệt hướng dẫn repo, skill, MCP](/blog/agents-md-skills-mcp-khac-nhau) trước khi thêm công cụ mới.
