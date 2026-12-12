Nếu backend đã có endpoint tra cứu, thêm MCP không nên đồng nghĩa viết lại toàn bộ nghiệp vụ. Câu hỏi cần trả lời là ứng dụng AI cần khám phá và gọi những capability nào, còn hệ thống hiện tại đã bảo đảm quyền và dữ liệu ra sao.

## 1. Bắt đầu từ người gọi

Một web dashboard gọi endpoint do đội phát triển kiểm soát có thể chỉ cần REST. Một ứng dụng AI cần biết có tool nào, input nào hợp lệ và kết quả có ý nghĩa gì có thể hưởng lợi từ lớp MCP. [MCP server concepts](https://modelcontextprotocol.io/docs/learn/server-concepts) mô tả các capability mà server có thể cung cấp.

Đây là lựa chọn thiết kế, không phải yêu cầu mọi API phải có một phiên bản MCP. Liệt kê một tác vụ cụ thể trước: tìm tài liệu, kiểm tra job hay xem thống kê được phép đọc.

## 2. Giữ một lõi nghiệp vụ

Sơ đồ đề xuất cho một endpoint tìm tài liệu:

```text
REST handler ─┐
              ├─ xác thực → service tìm kiếm → kiểm tra scope → dữ liệu
MCP adapter ──┘
```

Hai adapter có thể chuyển lỗi và định dạng đầu ra khác nhau, nhưng không nên tự cài hai bộ quy tắc “ai được xem tài liệu”. Nếu service nhận một principal, cả hai đường gọi phải lấy nó từ ngữ cảnh tin cậy.

Đặc biệt, quyền được gọi một tool không tự động là quyền đọc mọi bản ghi mà tool đó truy cập. Mỗi lần truy xuất vẫn cần kiểm tra tài nguyên thuộc phạm vi nào.

## 3. So sánh bằng một bảng hợp đồng

| Điểm cần chốt | Câu hỏi review |
| --- | --- |
| Input | Dữ liệu nào do người gọi chọn, dữ liệu nào do server xác định? |
| Output | Có thể trả ít trường hơn mà vẫn đủ cho tác vụ không? |
| Lỗi | Không tìm thấy, không có quyền và lỗi hệ thống được diễn đạt thế nào? |
| Giới hạn | Thời gian, kích thước và số kết quả được kiểm soát ở đâu? |

Sau đó chạy cùng tập tình huống qua cả hai adapter. Kết quả nghiệp vụ cần nhất quán dù cấu trúc response khác nhau.

## 4. Tính cả công vận hành

Thêm một giao diện mới có nghĩa là thêm cấu hình xác thực, quan sát lỗi, phiên bản SDK và kiểm tra tương thích với client. Nếu chưa có ứng dụng AI thực sự cần gọi, hãy giữ bản thử với dữ liệu mẫu và kiểm chứng lợi ích trước.

Khi có nhu cầu, bắt đầu bằng một tool chỉ đọc, đặt tên theo hành động và phạm vi cụ thể. [Ví dụ tra cứu bằng Python](/blog/mcp-server-python-tool-chi-doc) giúp thử phần nghiệp vụ độc lập trước khi cấu hình transport. Với remote server, đọc [hướng dẫn authorization MCP](https://modelcontextprotocol.io/docs/tutorials/security/authorization) của phiên bản bạn triển khai.
