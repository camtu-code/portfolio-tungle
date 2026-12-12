# Blog TungLeDev

## Định vị

**Xây và vận hành sản phẩm AI / full-stack với ngân sách của một developer độc lập.**

Độc giả chính: sinh viên IT, developer mới đưa sản phẩm lên production, người cần hiểu cách ra quyết định kỹ thuật trong một dự án nhỏ. Ngôn ngữ: tiếng Việt; giữ tên API, thuật ngữ và code khi dịch làm mất nghĩa.

Nhịp nội dung: khoảng **4 bài công nghệ / 1 bài đời sống dev**. Đây là định hướng biên tập, không phải giới hạn cứng trong phần mềm. Bài đời sống vẫn gắn với việc học và làm nghề. Năm bài ban đầu có đúng bốn bài kỹ thuật và một bài góc nhìn.

Đã triển khai thêm **40 bài hoàn chỉnh** từ danh mục mở rộng: tổng cộng **45 bài công khai trong source**, gồm **36 bài kỹ thuật / 9 bài đời sống dev**. Bản nháp Gemini đã được hoàn thiện và đưa vào nhóm này. Metadata của nhóm mở rộng nằm trong `src/data/blog-expanded.ts`, nhãn chủ đề ở `src/data/blog-taxonomy.ts`. Trang blog có tìm kiếm không dấu và lọc chủ đề; các bài vẫn được dựng tĩnh.

File thực hành công khai nằm trong `public/blog-examples/`: hướng dẫn agent mẫu, JSON Schema, ca đánh giá nhân tạo, hàm Python chỉ đọc, Compose lab, bảng benchmark trống và mẫu postmortem. Các mẫu không phải cấu hình production đã đo hoặc kết quả chạy API/model thật.

Danh mục mở rộng có đối chiếu nguồn ngày 12/12/2026 nằm ở
[40 góc bài theo xu hướng và năng lực dự án](blog-opportunities-2026-12.md),
gồm 32 góc kỹ thuật, 8 góc học tập/đời sống, các bài ưu tiên và chất liệu cần chuẩn bị.

## Phạm vi triển khai

- `/blog`: danh sách bài, chia riêng Công nghệ thực chiến và Đời sống dev.
- `/blog/[slug]`: bài Markdown được dựng tĩnh khi build, có metadata, canonical, Open Graph, BlogPosting, breadcrumb và bài liên quan.
- `/blog/feed.xml`: RSS; sitemap chính tự thêm blog và các bài đã xuất bản.
- Nội dung bài trong `content/blog/*.md`; metadata trong `src/data/blog.ts`.
- Không đọc database để phục vụ blog. Khu vực `/admin/blog` cũ dùng Prisma **không quản lý blog Markdown này**; không ghi hoặc migrate database trong thay đổi này.
- Trang chủ, các section dự án, CV, global CSS và metadata portfolio giữ nguyên. Menu dùng nhánh riêng khi ở `/blog` để các liên kết quay về portfolio hoạt động đúng.
- Chưa thêm liên kết Blog vào giao diện trang chủ để giữ nguyên portfolio theo yêu cầu. `/blog` có trong sitemap và truy cập trực tiếp được. Nếu sau này chủ website cho phép một thay đổi nhỏ, thêm một liên kết Blog ở footer sẽ giúp người xem portfolio tìm đến blog dễ hơn.

## Xuất bản một bài

1. Tạo `content/blog/slug-khong-dau.md`, dùng chữ thường và dấu gạch nối.
2. Thêm metadata tương ứng vào `BLOG_POSTS` trong `src/data/blog.ts`:

```ts
{
  slug: 'ten-bai-viet',
  title: 'Một tiêu đề giải quyết bài toán cụ thể',
  description: 'Tóm tắt nội dung, phạm vi và điều người đọc nhận được.',
  publishedAt: '2026-12-12',
  updatedAt: '2026-12-12',
  category: 'engineering', // hoặc 'dev-life'
  topic: 'projects', // xem các nhãn trong src/data/blog-taxonomy.ts
  kind: 'guide', // guide | case-study | perspective
  tags: ['Next.js', 'Tên dự án'],
  status: 'DRAFT',
}
```

3. Không viết H1 trong Markdown vì tiêu đề đã được render từ metadata. Bắt đầu các phần bằng `##`. Có thể dùng code fence, bảng, danh sách và liên kết. Raw HTML bị bỏ qua; đây không phải MDX thực thi code.
4. Review bài, đổi `status` thành `PUBLISHED`, rồi chạy `npm run build` và kiểm tra `/blog/slug-khong-dau`.
5. Deploy qua quy trình Vercel hiện tại của repo. Bài mới chỉ xuất hiện trên website sau khi bản deploy mới được đưa lên. Không đổi slug của bài đã được index nếu chưa chuẩn bị redirect.

Draft không xuất hiện ở trang danh sách, sitemap, RSS, `generateStaticParams` hoặc trang chi tiết. URL không có trong danh sách xuất bản trả 404. Sửa nội dung thì cập nhật `updatedAt`; không tạo ngày lịch sử giả.

## Cách viết từ hồ sơ năng lực

- **Case study:** dùng source, release note hoặc bằng chứng hiện có để giải thích bài toán, lựa chọn, đánh đổi và cách kiểm tra. Ghi ngày và phạm vi cho mọi số liệu.
- **Hướng dẫn:** code minh họa phải được gọi là minh họa; đừng mô tả nó như code đã chạy trong dự án.
- **Góc nhìn:** có thể đề xuất phương pháp làm việc; chỉ kể sự kiện cá nhân khi tác giả xác nhận.
- Không suy ra traffic tìm kiếm hay độ cạnh tranh chỉ từ một danh sách từ khóa. Bảng dưới là ý tưởng biên tập, chưa phải kết quả nghiên cứu keyword có volume.
- Giữ bí mật, ảnh người học, nội dung đề thi riêng tư, thông tin thanh toán và địa chỉ hạ tầng nội bộ ngoài bài công khai.

Hai điểm đã đối chiếu:

1. Hồ sơ ghi S2G dùng VPS Oracle 4 OCPU / 24 GB. Tài liệu Oracle đọc ngày 12/12/2026 đang mô tả hạn mức Always Free A1 tương đương 2 OCPU / 12 GB. Không biến cấu hình riêng của S2G thành lời hứa cho tài khoản mới; kiểm tra lại Console và tài liệu trước mỗi lần cập nhật bài.
2. Theo `docs/research/cogniassess.md`, CogniAssess đã thay pipeline TensorFlow.js cũ bằng worker Python/OpenCV. Có thể viết bài so sánh hoặc lịch sử chuyển đổi; không gọi TensorFlow.js là kiến trúc production hiện hành.

## Kho ý tưởng tiếp theo: 16 kỹ thuật / 4 góc nhìn

Các tiêu đề sau là đề xuất. Trước khi viết, bổ sung bằng chứng được nêu trong cột cuối. Không tự tạo số liệu tiết kiệm, sự cố hoặc kết quả triển khai.

| Nhóm | Góc bài / cụm truy vấn dự kiến | Chất liệu cần đối chiếu |
| --- | --- | --- |
| Hạ tầng | OrbStack trên MacBook M1: chuẩn bị image ARM cho VPS | Phiên bản, cấu hình local thực tế, output kiểm tra image |
| Hạ tầng | Trỏ domain qua Cloudflare: DNS, TLS và reverse proxy | Cấu hình đã che thông tin riêng, tài liệu Cloudflare hiện hành |
| Hạ tầng | Next.js + Express trên một VPS: chia dịch vụ thế nào? | Cấu trúc S2G, systemd/Nginx, quy trình deploy và rollback |
| Hạ tầng | Backup MariaDB: thử restore trước khi tin bản sao lưu | Quy trình và log restore vào môi trường riêng |
| Hạ tầng | Chuyển database managed về VPS: những chi phí không nằm trên hóa đơn | Case study S2G, trách nhiệm vận hành và phạm vi đo |
| Dự án | CogniAssess: đưa PDF và ảnh đề thi vào luồng Gemini có kiểm tra | Source import hiện hành, tệp mẫu có quyền sử dụng, schema đầu ra |
| Dự án | Trích dẫn C1, C2 trong Light RAG: kiểm tra bằng chứng trước khi lưu câu hỏi | Source chọn lọc, validation, ví dụ đã loại dữ liệu riêng tư |
| Dự án | Chặn race condition khi autosave đề thi | Source và regression test tương ứng |
| Dự án | Không đưa lời giải riêng của giáo viên vào payload học sinh | Mapper dữ liệu, kiểm tra quyền và ví dụ payload đã rút gọn |
| Dự án | Sun Study / S2G: timer server anchor khi điện thoại ngủ rồi kết nối lại | Domain timer, nguồn thời gian và tình huống reconnect |
| Dự án | Đồng bộ bot Discord và web: chọn một nguồn tính KPI | Source dự án đúng tên, transaction/snapshot, không gộp Camlo với Life of Study khi chưa xác nhận |
| Dự án | Từ nhiều truy vấn tuần tự đến một snapshot dashboard | Case study Life of Study, điều kiện đo và giới hạn so sánh |
| AI & Workflow | Carevia: vì sao fallback sau tool call khác một câu chào? | Public case study và provider history adapter |
| AI & Workflow | Guardrail có version: biết lần đánh giá đang dùng policy nào | Policy fingerprint và record đánh giá công khai |
| AI & Workflow | Giao AI agent một lát cắt MVP đủ nhỏ để review | Task mẫu, diff thực tế, tiêu chí chấp nhận và rollback |
| AI & Workflow | Tối ưu prompt bằng bộ tình huống cố định trước khi đổi model | Prompt trước/sau, tập đánh giá có quyền dùng và usage thực |
| Đời sống dev | Chuẩn bị bảo vệ đồ án từ nhật ký quyết định kỹ thuật | Kinh nghiệm được tác giả xác nhận, ví dụ tài liệu đã làm sạch |
| Đời sống dev | GitHub Student Developer Pack: chọn ưu đãi theo nhu cầu đồ án | Điều kiện Education và ưu đãi còn hiệu lực khi xuất bản |
| Đời sống dev | MacBook Air M1: cách sắp xếp môi trường học và dev | Máy và cấu hình thật, trải nghiệm được xác nhận, không bịa benchmark |
| Đời sống dev | Học AI thực chiến: biến một lỗi thành ghi chú và bài kiểm tra | Một tình huống thật, cách học và thay đổi quan sát được |

## Kiểm tra trước và sau khi deploy

Trước khi deploy: build thành công, bài đã xuất bản có URL và canonical riêng, sitemap/RSS không chứa draft, menu từ blog quay về portfolio được, trang đọc tốt trên mobile và cả hai theme.

Sau khi deploy: kiểm tra `/blog`, một URL bài, `/blog/feed.xml` và `/sitemap.xml` trên tên miền thật. Có thể gửi sitemap qua Google Search Console của chủ website và theo dõi impression/click theo trang. Cấu trúc SEO giúp crawler đọc nội dung; không bảo đảm Google index, thứ hạng hay traffic.
