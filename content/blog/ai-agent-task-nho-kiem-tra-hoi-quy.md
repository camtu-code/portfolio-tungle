“Thêm chức năng tìm kiếm” nghe ngắn nhưng có thể kéo theo đổi giao diện, gọi API và sửa cấu trúc dữ liệu. Khi làm việc với AI agent, mình thích diễn đạt task bằng hành vi quan sát được. Bài này dùng ví dụ tìm bài trong blog để xây một phạm vi dễ review.

## 1. Mô tả đầu vào và kết quả

Một task hữu ích có thể viết như sau:

```text
Người đọc nhập từ khóa vào trang /blog.
Tìm trong tiêu đề, mô tả, tag và tên chủ đề.
Tìm không phân biệt hoa thường hoặc dấu tiếng Việt.
Khi xóa bộ lọc, tất cả bài công khai xuất hiện lại.
Giữ nguyên trang chủ và URL từng bài.
```

Đây là tiêu chí cho người dùng. Quyết định dùng state cục bộ hay một dịch vụ tìm kiếm nên dựa trên lượng nội dung và yêu cầu thực tế. Với một danh mục nhỏ đã có metadata trong HTML, tìm tại client là một lựa chọn có thể đánh giá trước khi thêm hạ tầng.

## 2. Xác định vùng ảnh hưởng

Liệt kê các điểm có thể bị thay đổi: danh sách bài, số kết quả, trạng thái rỗng, điều hướng bàn phím và dữ liệu bài chưa công khai. Nếu thêm bộ lọc chủ đề, kiểm tra khi kết hợp nó với từ khóa thay vì chỉ thử từng control riêng.

Một bảng chấp nhận ngắn đủ làm đầu vào cho review:

| Ca thử | Kết quả mong đợi |
| --- | --- |
| `do an` | Tìm được nội dung có “đồ án” |
| Từ khóa không khớp | Có thông báo và cách xóa bộ lọc |
| Chọn chủ đề rồi gõ từ khóa | Áp dụng đồng thời hai điều kiện |
| JavaScript bị tắt | Nội dung bài công khai vẫn có trong HTML ban đầu |

Ca cuối cần được kiểm tra trên bản dựng thật; không suy ra chỉ từ việc dùng một framework có server rendering.

## 3. Review diff theo luồng

Đọc từ đầu vào đến phần lọc rồi tới cách render. Hỏi tại sao mỗi file được sửa. Nếu task chỉ cần metadata, việc gửi toàn bộ nội dung bài hoặc dữ liệu quản trị xuống browser cần một lý do rõ ràng.

Để agent tự kiểm tra trước khi báo xong, đưa lệnh chính xác của repo vào [AGENTS.md](/blog/agents-md-nextjs-doc-dung-phien-ban). Đừng bắt agent chạy lại cả bộ kiểm tra nhiều lần nếu chỉ vừa sửa một đoạn chữ; chọn kiểm tra theo rủi ro và phần bị ảnh hưởng.

## 4. Khi kết quả lệch, sửa mô tả trước khi mở rộng task

Nếu tìm kiếm cho kết quả sai, lưu một đầu vào tái hiện được và kết quả mong đợi. Đừng gộp ngay việc thay font, viết lại card và đổi nguồn dữ liệu vào cùng lần sửa. Một diff nhỏ giúp xác định nguyên nhân và quay lại dễ hơn.

[Hướng dẫn AGENTS.md](https://agents.md/) là nguồn tham khảo về việc đặt quy ước cho agent. Phần task và bảng kiểm tra ở đây là ví dụ thiết kế, không phải số liệu về năng suất của một công cụ cụ thể.
