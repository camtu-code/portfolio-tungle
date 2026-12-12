Khi nhập một đề scan, lỗi có thể nằm ở chất lượng ảnh, thứ tự đọc hoặc cách ứng dụng ánh xạ trường. Nếu chỉ nhìn JSON cuối cùng, rất khó biết cần sửa prompt hay chuẩn bị lại tài liệu. Bài này đề xuất một quy trình kiểm tra theo từng tầng, không đưa ra tỷ lệ nhận dạng cho một model cụ thể.

## 1. Giữ một bộ mẫu nhỏ có đáp án đối chiếu

Tạo tài liệu được phép sử dụng với các tình huống khác nhau: chữ có dấu rõ, trang nghiêng, hai cột, bảng nhiều hàng và đáp án ở trang riêng. Lưu bản gốc, kết quả mong đợi theo từng trường và phiên bản xử lý.

Không gọi toàn bộ vấn đề là “OCR sai”. Với [Gemini document processing](https://ai.google.dev/gemini-api/docs/document-processing), model có thể xử lý cả ngữ cảnh cấu trúc; đầu ra sai vẫn cần được phân loại theo dữ liệu thực tế nhận về.

## 2. Chẩn đoán từ tệp tới bản nháp

| Quan sát | Điểm cần kiểm tra |
| --- | --- |
| Mất một dấu hoặc ký tự | Độ rõ bản gốc, font và kết quả trích nội dung |
| Câu hỏi dính với câu sau | Thứ tự đọc, cột, số thứ tự và ranh giới câu |
| Lệch đáp án trong bảng | Mapping hàng/cột, ô trống, tiêu đề bảng |
| Đáp án đúng hình thức nhưng không khớp đề | Quan hệ câu hỏi–đáp án và bước duyệt |

Thử thay một yếu tố mỗi lần. Nếu đổi đồng thời model, prompt và ảnh đầu vào, bạn sẽ khó biết yếu tố nào giúp kết quả khác đi.

## 3. Đưa phần chưa chắc chắn về trạng thái cần duyệt

Ví dụ cấu trúc bản nháp đề xuất:

```json
{
  "sourcePage": 2,
  "questionNumber": "7",
  "stem": "Nội dung được trích từ tài liệu mẫu",
  "reviewReasons": ["answer_table_alignment"],
  "publicationStatus": "DRAFT"
}
```

`reviewReasons` phải do quy tắc ứng dụng hoặc quá trình review xác định. Không dùng điểm tự tin do model tự báo như một xác suất đúng đã được hiệu chuẩn. Người duyệt cần có cách xem lại vị trí nguồn liên quan.

## 4. Đánh giá theo trường thay vì chỉ đếm tệp thành công

Một tệp có thể được xử lý xong nhưng sai một đáp án quan trọng. Khi tự đo, ghi số câu, số lựa chọn, trường thiếu, lỗi mapping và những chỗ người duyệt phải sửa. Nêu rõ bộ mẫu, không suy ra độ chính xác cho mọi đề tiếng Việt.

Nếu tài liệu riêng tư, giữ bản mẫu thay thế để tái hiện lỗi mà không chia sẻ đề thật. Sau khi sửa một lỗi, thêm ca đó vào tập kiểm tra cố định. Tham khảo [luồng Gemini PDF sang JSON](/blog/cogniassess-gemini-nhap-de-thi-pdf) và [schema câu hỏi mẫu](/blog-examples/question-schema.json) để tách phần parse khỏi phần duyệt.
