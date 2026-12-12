Hỗ trợ ba định dạng không nhất thiết cần ba bộ quy tắc xuất bản đề thi. Phần đọc Word, Excel và PDF có thể khác nhau, nhưng câu hỏi đầu ra cần đi qua cùng validation và quy trình duyệt. Bài này mô tả một cách tách adapter từ bối cảnh nhập tài liệu của CogniAssess.

## 1. Định nghĩa bản nháp chuẩn hóa

Đầu ra của adapter nên giữ nội dung và vị trí nguồn, chưa quyết định câu hỏi được công khai. Ví dụ TypeScript minh họa cho một loại câu hỏi:

```ts
type ImportedQuestion = {
  stem: string;
  options: { id: string; text: string }[];
  correctOptionId: string | null;
  source: {
    fileId: string;
    locator: string; // Ví dụ: page:2 hoặc sheet:DeThi!A7:F7
  };
  reviewReasons: string[];
};
```

Giá trị `null` ở đáp án thể hiện chưa xác định, không tự chọn lựa chọn đầu tiên để làm dữ liệu có vẻ đầy đủ. Với nhiều loại câu hỏi, dùng hợp đồng phân biệt rõ loại và quy tắc của từng loại.

## 2. Mỗi adapter chịu trách nhiệm phần định dạng

Adapter Excel giải quyết cột, sheet và ô trống. Adapter Word giải quyết đoạn, bảng và thứ tự nội dung. Adapter PDF cần xử lý trang và cấu trúc được trích. Nếu dùng model để đọc tài liệu, kiểm tra [định dạng và giới hạn provider đang hỗ trợ](https://ai.google.dev/gemini-api/docs/document-processing) tại thời điểm tích hợp.

Điều quan trọng là không để mỗi adapter tự đặt quy tắc quyền, mã lớp hay trạng thái duyệt. Các quy tắc đó thuộc lớp nghiệp vụ chung.

## 3. Đưa cả ba đường nhập qua một cổng kiểm tra

Lớp chung có thể kiểm tra câu hỏi rỗng, ID lựa chọn trùng, đáp án không có trong lựa chọn, loại câu chưa hỗ trợ và nguồn bị thiếu. Nếu đầu vào chưa đủ, trả một bản nháp có lỗi theo trường để người dùng sửa.

Tạo một câu hỏi mẫu được biểu diễn ở cả ba định dạng. Sau khi import, so sánh các trường chuẩn hóa; không cần JSON giống từng byte nếu locator nguồn khác nhau. Tiếp theo thử một lỗi nghiệp vụ giống nhau qua cả ba đường để xác nhận validation nhất quán.

## 4. Tách dữ liệu dùng để soạn khỏi payload người học

Hồ sơ CogniAssess mô tả gợi ý và lời giải riêng của giáo viên được tách khỏi dữ liệu học sinh. Khi thiết kế tương tự, kiểm tra response của API theo vai trò thay vì chỉ giấu một component trên giao diện.

Giữ trace của lần import đủ để lần sau biết bản nháp đến từ đâu, nhưng tránh đưa toàn bộ tệp vào log. [Bài kiểm tra JSON câu hỏi](/blog/cogniassess-gemini-nhap-de-thi-pdf) minh họa phần quan hệ đáp án; [portfolio CogniAssess](/#projects) cung cấp bối cảnh dự án thật.
