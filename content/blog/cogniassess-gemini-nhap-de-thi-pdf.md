Một tệp đề thi có thể có câu hỏi, bảng, công thức và đáp án nằm ở các trang khác nhau. Nhận được JSON từ model mới giải quyết phần biểu diễn. Trước khi lưu, ứng dụng còn phải kiểm tra cấu trúc, quan hệ giữa các trường và trạng thái duyệt.

Bài này lấy bối cảnh chức năng nhập tài liệu của CogniAssess, nhưng schema và ví dụ dưới đây là mẫu thiết kế rút gọn, không phải bản sao source production.

## 1. Giữ kết quả đầu tiên ở trạng thái bản nháp

[Gemini document processing](https://ai.google.dev/gemini-api/docs/document-processing) mô tả khả năng hiểu tài liệu và trích xuất dữ liệu. Khi xây luồng nhập, lưu nguồn gốc tệp, trang hoặc đoạn liên quan cùng phiên bản xử lý. Chỉ dùng tài liệu được phép đưa tới provider.

Luồng đề xuất:

```text
Tệp mẫu → kiểm tra đầu vào → gọi model → parse JSON
        → validation nghiệp vụ → bản nháp → giáo viên duyệt
```

Nếu một bước thất bại, trả lỗi theo bước đó. Đừng biến lỗi parse thành thông báo chung “AI không hoạt động” khiến người dùng phải upload lại toàn bộ.

## 2. Kiểm tra quan hệ mà schema chưa đủ diễn đạt

Với câu trắc nghiệm một đáp án, ngoài việc có danh sách lựa chọn, ID đáp án phải nằm trong danh sách và không được trùng ID. Mẫu JavaScript sau chạy độc lập trong Node:

```js
function validateQuestion(question) {
  if (!question || typeof question.stem !== 'string' || !question.stem.trim()) {
    return false;
  }
  if (!Array.isArray(question.options) || question.options.length < 2) return false;
  if (!question.options.every(option =>
    option && typeof option.id === 'string' && option.id.trim()
    && typeof option.text === 'string' && option.text.trim())) return false;
  const ids = question.options.map(option => option.id);
  return new Set(ids).size === ids.length
    && typeof question.correctOptionId === 'string'
    && ids.includes(question.correctOptionId);
}
```

Hàm này chỉ minh họa một loại câu hỏi. Nó không đánh giá đáp án đúng về kiến thức, không kiểm tra công thức và không đủ cho toàn bộ định dạng câu hỏi của CogniAssess.

## 3. Thử cả đầu ra đúng cấu trúc nhưng sai nghĩa

Tạo các ca giả: thiếu nội dung câu hỏi, trùng ID lựa chọn, đáp án trỏ tới lựa chọn không có, rồi một câu có đáp án tồn tại nhưng sai kiến thức. Ba lỗi đầu có thể chặn bằng validation; lỗi cuối cần đối chiếu nguồn và người duyệt.

Google cũng lưu ý trong [structured output](https://ai.google.dev/gemini-api/docs/structured-output) rằng giá trị đầu ra vẫn cần được ứng dụng kiểm tra. Schema hợp lệ không phải chứng nhận câu trả lời đúng.

## 4. Tách bản nháp giáo viên khỏi dữ liệu học sinh

Gợi ý chấm, lời giải và ghi chú riêng phải đi qua mapper theo vai trò khi trả dữ liệu. Kiểm tra payload thực tế của endpoint học sinh, không chỉ ẩn phần lời giải bằng CSS.

Tải [JSON Schema mẫu](/blog-examples/question-schema.json) để xây thử một hợp đồng nhỏ. Đọc tiếp [kiểm tra trích dẫn C1/C2](/blog/rag-trich-dan-c1-c2-kiem-tra-nguon) trước khi dùng nguồn do model đề xuất làm bằng chứng.
