Khi bắt đầu dùng coding agent, bạn có thể gặp ba thứ cùng xuất hiện: `AGENTS.md`, thư mục skill và MCP server. Chúng giải quyết các nhu cầu khác nhau. Phân biệt theo tác vụ sẽ giúp tránh đưa mọi quy tắc vào một file hoặc mở quá nhiều tool cho một công việc nhỏ.

## 1. AGENTS.md mô tả cách làm việc trong repo

Ví dụ: thư mục chứa source, lệnh build, quy ước migration và cách xác nhận thay đổi. [AGENTS.md](https://agents.md/) là một định dạng hướng dẫn; mức hỗ trợ và cách áp dụng cần kiểm tra theo công cụ bạn sử dụng.

Một dòng như “đọc tài liệu Next.js đúng phiên bản” có ích khi agent sửa routing. Nó không tạo thêm một API để agent gọi và cũng không tự ngăn một thao tác ghi dữ liệu.

## 2. Skill đóng gói một quy trình có thể dùng lại

[Agent Skills](https://agentskills.io/home) mô tả skill như một thư mục có `SKILL.md`, có thể kèm tài liệu, script và tài nguyên. Ví dụ giả định là skill chuẩn bị bản demo: đọc hướng dẫn, kiểm tra các URL cần trình bày và viết checklist theo mẫu.

Chọn skill khi phần khó nằm ở thứ tự làm việc hoặc kiến thức chuyên biệt có thể dùng cho nhiều task. Nếu một quy trình chỉ áp dụng trong một file, chưa chắc cần tạo một skill riêng.

## 3. MCP cung cấp giao diện kết nối capability

Một [MCP server](https://modelcontextprotocol.io/docs/learn/server-concepts) có thể đưa ra tool hoặc dữ liệu cho ứng dụng AI. Ví dụ thiết kế: tool tra cứu trạng thái một job mà agent không cần trực tiếp truy cập database.

Phần kiểm tra quyền phải ở phía hệ thống cung cấp tool. Lời hướng dẫn “chỉ đọc dữ liệu của tôi” không đủ để bảo vệ dữ liệu khi server vẫn cho phép truyền tùy ý user ID.

## 4. Ghép theo một luồng cụ thể

Giả sử muốn nhờ agent kiểm tra một lỗi import đề thi:

| Nhu cầu | Nơi phù hợp để bắt đầu |
| --- | --- |
| Biết lệnh chạy và vị trí source | AGENTS.md trong repo |
| Thực hiện quy trình chẩn đoán nhiều bước | Skill nếu đã có quy trình dùng lại |
| Tra cứu trạng thái job có xác thực | Tool phía server, có thể qua MCP |
| Sửa chính sách quyền | Source và bộ kiểm tra của backend |

Bảng này là cách phân vai đề xuất, không phải yêu cầu phải dùng cả ba thành phần. Một repo nhỏ có thể chỉ cần hướng dẫn rõ và các lệnh kiểm tra sẵn có.

## 5. Kiểm tra bằng quyền tối thiểu cần thiết

Đầu tiên cho agent giải quyết task với source mẫu và dữ liệu giả. Nếu cần thêm capability, ghi rõ dữ liệu được đọc, hành động được thực hiện và cách thu hồi quyền. Đánh giá kết quả bằng một tác vụ cụ thể thay vì số lượng plugin đã cài.

Đọc tiếp [thiết kế MCP tool chỉ đọc](/blog/mcp-server-python-tool-chi-doc) để xem ví dụ tách quyền khỏi tham số do model tạo.
