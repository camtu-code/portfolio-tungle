Blog bạn đang đọc được thêm như một khu vực riêng trong repo portfolio: nội dung Markdown, danh sách bài có metadata và các route dựng tĩnh. Mục tiêu của thay đổi là bổ sung nội dung có URL riêng trong khi giữ trang chủ, dữ liệu dự án và CV hiện có.

## 1. Một registry xác định bài nào được công khai

Cấu trúc chính trong repo:

```text
content/blog/*.md              nội dung
src/data/blog.ts               registry gốc
src/data/blog-expanded.ts      nhóm bài mở rộng
src/lib/blog.ts                lọc và đọc bài
src/app/blog/[slug]/page.tsx   trang chi tiết
src/app/blog/blog.module.css   CSS riêng
```

Loader chỉ đọc nội dung sau khi slug khớp một bài `PUBLISHED` trong registry. Đường dẫn do người dùng đưa vào không được dùng trực tiếp để đọc một tệp tùy ý. Metadata và nội dung được liên kết bằng slug ổn định.

## 2. Dựng trước URL và metadata

Trang chi tiết dùng `generateStaticParams` cho các bài công khai và tắt dynamic params ngoài danh sách. Kiểu `params` được viết theo phiên bản Next.js đang cài. Tham khảo [tài liệu generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params), rồi đối chiếu tài liệu đi kèm package trước khi sao chép code.

Canonical của bài trỏ về chính URL bài, không kế thừa URL trang chủ. Open Graph, Twitter và JSON-LD dùng tiêu đề, mô tả và ngày của bài. Sitemap và RSS cùng lấy danh sách đã lọc để tránh mỗi nơi có một chính sách công khai khác nhau.

## 3. Cô lập CSS và xử lý menu theo route

CSS Modules giữ các class của blog trong phạm vi riêng. Menu có nhánh áp dụng khi ở `/blog`, để liên kết về section portfolio dùng đúng đường dẫn. Không cần viết lại layout hoặc các section chính để tạo khu vực nội dung mới.

Phần tìm kiếm chỉ nhận metadata bài công khai; Markdown được render ở trang chi tiết. Danh sách ban đầu vẫn chứa các bài công khai trong HTML, còn bộ lọc giúp người đọc thu hẹp nội dung khi JavaScript hoạt động.

## 4. Kiểm tra những ràng buộc ban đầu

Kiểm tra build, canonical riêng, URL không có trả 404, liên kết nội bộ và hai theme. Đối chiếu các tệp trang chủ, global CSS, dữ liệu dự án và CV với bản trước để xác nhận không đổi nội dung ngoài phạm vi.

## 5. Xuất bản là một bước riêng

Đổi bài thành `PUBLISHED` trong repo rồi build chưa tự đưa nó lên tên miền thật. Cần phát hành deployment qua quy trình hiện có và kiểm tra URL sau deploy. Khu vực quản trị blog dùng database cũ không chỉnh các tệp Markdown này.

Nếu dùng agent để làm thay đổi tương tự, bắt đầu bằng [AGENTS.md theo phiên bản](/blog/agents-md-nextjs-doc-dung-phien-ban) và một phạm vi có thể kiểm tra rõ ràng.
