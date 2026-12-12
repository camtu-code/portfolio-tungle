Một câu trả lời gắn nhãn `[C1]` trông đáng tin hơn câu không có nguồn. Nhưng ký hiệu đó có thể trỏ sai chunk, trích một đoạn không tồn tại hoặc dùng đúng đoạn cho một kết luận không được hỗ trợ. Đây là ba vấn đề khác nhau cần kiểm tra riêng.

## 1. Cấp ID cho nguồn trước khi gọi model

Tạo các chunk trong ứng dụng rồi gắn ID ổn định trong phạm vi request. Ví dụ nhân tạo để thử validator:

```json
{
  "C1": "Mỗi buổi học mẫu kéo dài 25 phút.",
  "C2": "Thời gian nghỉ mẫu là 5 phút."
}
```

Nhờ model trả về câu trả lời kèm danh sách `chunkId` và đoạn trích. Không để model tự khai sinh một ID rồi coi ID đó là bằng chứng đã có trong kho tài liệu.

## 2. Kiểm tra nguồn và đoạn trích

Mẫu hàm JavaScript minh họa:

```js
function hasVerbatimEvidence(chunks, evidence) {
  return Boolean(evidence)
    && typeof evidence.chunkId === 'string'
    && typeof evidence.quote === 'string'
    && evidence.quote.trim().length > 0
    && Object.hasOwn(chunks, evidence.chunkId)
    && chunks[evidence.chunkId].includes(evidence.quote);
}
```

Hàm kiểm tra sự tồn tại của đoạn trích chính xác, không chứng minh quan hệ suy luận. Nếu cần chuẩn hóa Unicode hoặc khoảng trắng, áp dụng quy tắc rõ ràng cho cả nguồn và trích dẫn rồi kiểm tra lại ca biên; chuẩn hóa quá mạnh có thể che sự khác biệt quan trọng.

## 3. Một đoạn đúng vẫn có thể hỗ trợ kết luận sai

Với nguồn mẫu trên, kết luận “mọi học sinh học tốt nhất trong 25 phút” không được chứng minh chỉ vì C1 có con số 25. Thiết kế phần duyệt hoặc đánh giá cần xét câu trả lời có vượt quá phạm vi nguồn không.

[Structured output của Gemini](https://ai.google.dev/gemini-api/docs/structured-output) giúp định hình dữ liệu, nhưng vẫn cần kiểm tra ý nghĩa. Với câu hỏi thiếu nguồn, một trạng thái từ chối hoặc yêu cầu bổ sung tài liệu hữu ích hơn việc ép model phải điền đủ trường.

## 4. Giữ các phép kiểm tra thành ca hồi quy

Ít nhất thử nguồn không tồn tại, quote rỗng, quote bị sửa một con số, quote chính xác và kết luận vượt nguồn. Khi đổi cách chia chunk hoặc prompt, chạy lại cùng tập dữ liệu mẫu để biết lớp nào thay đổi.

Hồ sơ [CogniAssess trong portfolio](/#projects) mô tả Light RAG với trích dẫn nguồn và validation. Các đoạn C1/C2 ở đây là dữ liệu tự tạo để giải thích, không phải nội dung đề thi hay phép đánh giá production.

Đọc tiếp [RAG tài liệu local và kiểm tra retrieval](/blog/rag-tai-lieu-local-truoc-khi-tang-context) nếu model thường trả lời từ những đoạn không liên quan.
