Khi chatbot trả lời từ đoạn tài liệu không liên quan, tăng context chưa chắc giải quyết nguyên nhân. Cần biết lỗi nằm ở việc chọn nguồn, lắp ngữ cảnh hay sinh câu trả lời. Bài này mô tả một bài tập RAG nhỏ có thể kiểm tra theo từng lớp.

## 1. Tạo câu hỏi cùng nguồn mong đợi

Chuẩn bị vài tài liệu giả có nội dung phân biệt được: quy tắc đặt phòng, lịch bảo trì và cách gửi yêu cầu hỗ trợ. Với mỗi câu hỏi, ghi chunk nào có đáp án; thêm một câu hoàn toàn không có trong tài liệu.

Ví dụ một ca kiểm tra tự tạo:

```json
{
  "id": "retrieval-01",
  "question": "Lịch bảo trì được mô tả ở đâu?",
  "expectedChunkIds": ["maintenance-01"],
  "answerable": true
}
```

Đầu tiên chỉ đánh giá kết quả tìm kiếm, chưa gọi model sinh câu trả lời. Cách này tránh để một câu trả lời nghe hợp lý che việc nguồn đúng chưa được lấy ra.

## 2. Quan sát chunk và metadata

Kiểm tra ranh giới đoạn, tiêu đề, locator nguồn và phạm vi quyền. Một đoạn bị cắt giữa bảng có thể làm mất thông tin ngay từ đầu. Nếu chỉ mục có nhiều tài liệu, áp dụng điều kiện quyền trước khi ghép ngữ cảnh cho model.

Đừng coi một điểm tương đồng bất kỳ là xác suất trả lời đúng. Ý nghĩa và thang điểm phụ thuộc phương pháp retrieval; cần đánh giá trên dữ liệu của tác vụ đang làm.

## 3. Thử số lượng nguồn có kiểm soát

Giữ nguyên bộ câu hỏi, thay một yếu tố như kích thước chunk hoặc số đoạn được lấy. Ghi nguồn mong đợi có xuất hiện không, lượng đoạn không liên quan và câu nào vẫn không có đủ bằng chứng.

Nếu đổi cả embedding model, cách chia đoạn và prompt trong cùng một lần, rất khó truy nguyên thay đổi. Lưu một phiên bản chỉ mục cùng phiên bản tài liệu để có thể chạy lại.

## 4. Sau retrieval mới kiểm tra câu trả lời

Yêu cầu đầu ra chỉ rõ nguồn đã sử dụng và trạng thái chưa đủ dữ liệu. Đối chiếu đoạn trích bằng [validator C1/C2](/blog/rag-trich-dan-c1-c2-kiem-tra-nguon), sau đó review kết luận có vượt quá tài liệu không.

[Tài liệu Ollama](https://docs.ollama.com/api/generate) mô tả đường gọi model local, còn pipeline retrieval và quyền truy cập là phần ứng dụng cần thiết kế. Bài này chưa chọn một vector database hoặc báo một kết quả benchmark.

## 5. Chỉ tăng context khi biết cần giữ thêm gì

Khi nguồn đúng đã có nhưng bị cắt mất hoặc cần nhiều đoạn liên quan, việc điều chỉnh ngân sách context mới có giả thuyết cụ thể để thử. Ghi chất lượng và tài nguyên cùng lúc. Đọc [cách đánh giá trên bộ ca cố định](/blog/danh-gia-prompt-model-bo-kiem-thu-co-dinh) để giữ phép so sánh nhất quán.
