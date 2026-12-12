# Deploy blog TungLeDev

Source hiện có 45 bài tiếng Việt: 5 bài ban đầu và 40 bài mở rộng, theo tỷ lệ 36 kỹ thuật / 9 đời sống dev. Bản nháp Gemini đã được hoàn thiện. Tất cả bài có `PUBLISHED` sẽ xuất hiện sau khi bản source này được deploy.

## Đưa đúng file vào commit

Nếu deploy qua Git đã kết nối với Vercel, stage các file thuộc thay đổi blog:

```bash
git add README.md package.json package-lock.json src/app/blog src/app/sitemap.ts src/components/MobileNav.tsx src/data/blog.ts src/data/blog-expanded.ts src/data/blog-taxonomy.ts src/lib/blog.ts content/blog public/blog-examples docs/blog-editorial.md docs/blog-opportunities-2026-12.md docs/blog-deploy.md
git diff --cached --stat
git commit -m "Add Vietnamese engineering blog with 45 articles"
git push
```

Kiểm tra nhánh đang push có phải nhánh production đã cấu hình trong Vercel không. Các tài liệu cá nhân hoặc thư mục đầu ra có sẵn ngoài danh sách trên không thuộc thay đổi blog. Mã mới chưa được tự động commit, push hoặc deploy bởi tác vụ này.

## Cấu hình

Giữ quy trình Next.js hiện tại, build bằng `npm run build`. Blog đọc Markdown trong repo và dựng trang tĩnh; không cần biến môi trường mới, schema hoặc migration database cho phần blog. Không cần chạy `db:push` để đưa các bài lên web.

`/admin/blog` dùng database cũ không quản lý các bài Markdown. Muốn cập nhật bài: sửa file trong `content/blog`, metadata trong `src/data/blog.ts` hoặc `src/data/blog-expanded.ts`, cập nhật ngày nếu phù hợp và deploy lại.

## Kiểm tra bản public sau deploy

- `https://tungledev.id.vn/blog`: 45 bài, tìm kiếm không dấu và lọc chủ đề.
- `https://tungledev.id.vn/blog/cogniassess-gemini-nhap-de-thi-pdf`: bài Gemini đã hoàn thiện.
- `https://tungledev.id.vn/blog/feed.xml`: 45 mục RSS.
- `https://tungledev.id.vn/sitemap.xml`: trang chủ, blog và 45 bài.
- `https://tungledev.id.vn/blog-examples/question-schema.json`: file mẫu tải được.
- Trang chủ, liên kết dự án và CV vẫn đúng nội dung gốc.

Build hoặc kiểm tra local không đồng nghĩa tên miền thật đã cập nhật. Chỉ xác nhận deploy sau khi deployment hoàn tất và các URL public được kiểm tra.
