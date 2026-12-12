Một coding agent có thể viết đúng TypeScript nhưng dùng API không tồn tại trong phiên bản Next.js của dự án. Với repo portfolio này, quy tắc đầu tiên trong `AGENTS.md` là đọc tài liệu đi kèm package đang cài trước khi sửa code. Đây là một điểm bắt đầu cụ thể để giảm việc đoán theo trí nhớ của model.

## 1. Ghi những điều có thể kiểm tra

Theo [định dạng AGENTS.md](https://agents.md/), file này dành cho hướng dẫn làm việc với repo. Mẫu dưới đây là ví dụ rút gọn cho một dự án Next.js, không phải cấu hình dùng được nguyên xi cho mọi codebase:

```md
# Làm việc với dự án

- Xem package.json để biết phiên bản và lệnh hiện có.
- Đọc hướng dẫn Next.js khớp package đang cài.
- Giữ phạm vi thay đổi đúng tác vụ được giao.
- Trước khi báo xong, chạy build và kiểm tra liên quan.
- Báo file đã sửa, cách kiểm tra và giới hạn còn lại.
```

Đừng ghi `npm test` nếu repo chưa có script đó. Nếu cần tài liệu cục bộ, kiểm tra đường dẫn thật rồi mới đưa vào hướng dẫn. Ở repo hiện tại, tài liệu nằm trong `node_modules/next/dist/docs/`; đường dẫn này không được mặc định có ở mọi bản phát hành.

Tải [file AGENTS.md mẫu](/blog-examples/AGENTS.example.md) rồi sửa lệnh và đường dẫn theo repo thật.

## 2. Nối quy tắc với một tác vụ nhỏ

Ví dụ tác vụ thêm blog cần nêu rõ trang nào được bổ sung, dữ liệu lấy từ đâu và phần nào phải giữ nguyên. Agent có thể đọc hướng dẫn routing, metadata và CSS Modules tương ứng thay vì đọc ngẫu nhiên cả bộ tài liệu.

```text
Mục tiêu: thêm /blog và trang bài viết dựng tĩnh.
Nguồn nội dung: Markdown trong repo.
Ràng buộc: giữ giao diện và dữ liệu trang chủ.
Chấp nhận: URL riêng, canonical đúng, bài không có trả 404.
Kiểm tra: build, liên kết và giao diện mobile.
```

Hướng dẫn repo xác định cách làm việc; task xác định kết quả cần đạt. Hai phần bổ sung cho nhau, không cần lặp toàn bộ quy tắc trong mỗi prompt.

## 3. Kiểm tra agent có thực sự dùng hướng dẫn

Sau một thay đổi, xem diff và kết quả lệnh thay vì chỉ đọc lời xác nhận. Có thể dùng một ca kiểm tra đơn giản: agent có tìm đúng file routing, dùng kiểu `params` phù hợp phiên bản và chạy đúng script hiện có không?

Vercel đã công bố [thử nghiệm AGENTS.md và tài liệu theo phiên bản](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals). Kết quả của thử nghiệm đó không thay thế việc đánh giá trên repo riêng của bạn.

## 4. Giữ file ngắn và có người chịu trách nhiệm cập nhật

Khi đổi package manager, thư mục hoặc quy trình deploy, cập nhật cả hướng dẫn. Một file dài chứa lệnh đã bỏ dễ khiến agent làm sai một cách nhất quán. Đưa chi tiết chuyên sâu vào tài liệu liên quan và chỉ rõ lúc nào cần đọc.

AGENTS.md không tự thực thi quyền, kiểm tra code hay bảo vệ database. Những ràng buộc cần được hỗ trợ bằng công cụ, quyền truy cập và bước review. Đọc tiếp [cách giao task nhỏ và kiểm tra hồi quy](/blog/ai-agent-task-nho-kiem-tra-hoi-quy).
