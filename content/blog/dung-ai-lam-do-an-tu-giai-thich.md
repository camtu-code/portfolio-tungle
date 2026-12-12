Một đồ án có AI hỗ trợ vẫn cần được người làm giải thích và sửa được. Thay vì cố nhớ từng dòng code, hãy chọn một luồng nghiệp vụ rồi theo nó từ giao diện đến dữ liệu. Bài này là bài tập chuẩn bị demo, không phải câu chuyện điểm số hay buổi bảo vệ đã diễn ra.

## 1. Chọn một thao tác đại diện

Ví dụ với ứng dụng đề thi: người dùng upload tệp, nhận bản nháp, sửa một câu và lưu. Vẽ các điểm đi qua, vai trò được phép thao tác và nơi dữ liệu trở thành bền vững.

Nếu chưa giải thích được vì sao một bước tồn tại, đọc lại source và chạy một input nhỏ. Đừng chỉ nhờ model viết một bài thuyết trình nghe trôi chảy về phần bạn chưa hiểu.

## 2. Tự trả lời năm câu hỏi

1. Input được kiểm tra ở đâu và trường nào có thể sai?
2. Danh tính và quyền của người thao tác được xác định thế nào?
3. Hệ thống lưu gì, chưa lưu gì ở mỗi trạng thái?
4. Khi dịch vụ ngoài lỗi, người dùng nhận được gì?
5. Có bằng chứng nào cho điều mình gọi là đã kiểm tra?

Một câu trả lời ngắn kèm vị trí source hoặc ca thử thường hữu ích hơn mô tả lại toàn bộ tech stack.

## 3. Dùng AI làm người hỏi lại

Prompt bài tập có thể viết:

```text
Tôi sẽ mô tả một luồng trong đồ án.
Hãy hỏi từng câu về dữ liệu, quyền, lỗi và đánh đổi.
Chỉ dùng thông tin tôi cung cấp.
Nếu thiếu bằng chứng, yêu cầu tôi chỉ ra source hoặc phép thử.
Đừng tự bổ sung tính năng hoặc số liệu vào phần trả lời.
```

Khi gặp câu khó, dừng để kiểm tra thay vì tạo một lời giải thích đoán. Sau đó thử sửa một yêu cầu nhỏ để xác nhận bạn hiểu mối liên hệ giữa các phần.

## 4. Chuẩn bị cả trạng thái lỗi

Giữ một tệp đúng, một tệp không đúng định dạng và một lần xử lý thất bại được mô phỏng. Nêu rõ ca nào là mock, ca nào dùng dịch vụ thật. Nếu buổi demo mất mạng, có thể trình bày dữ liệu mẫu và cấu trúc luồng mà không giả vờ một request live vừa thành công.

## 5. Ghi vai trò và giới hạn bằng lời của mình

Nói rõ phần mình quyết định, phần do thư viện hoặc dịch vụ cung cấp và cách AI hỗ trợ quá trình làm. Nếu chưa đo độ chính xác, tốc độ hay lượng người dùng, mô tả tính năng và phép kiểm tra hiện có thay vì tự thêm con số.

Đọc [mẫu ghi quyết định đồ án](/blog/ghi-chep-do-an-sinh-vien-it) và [task AI agent theo một luồng hoàn chỉnh](/blog/antigravity-mvp-theo-luong-nghiep-vu). Hai bài này giúp biến lời giải thích thành tài liệu dùng lại cho lần review tiếp theo.
