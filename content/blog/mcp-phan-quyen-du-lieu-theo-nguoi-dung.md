Một tool trả về JSON đúng nhưng chứa dữ liệu của người khác vẫn là một lỗi nghiêm trọng. Trong ứng dụng AI nhiều người dùng, schema đầu vào và xác thực kết nối chưa thay thế việc kiểm tra quyền trên từng bản ghi. Bài này dùng một mô hình database giả định để review phạm vi truy cập.

## 1. Tách principal khỏi tham số model tạo

Thiết kế input công khai có thể chỉ gồm `documentId`. Các trường như `tenantId`, vai trò hoặc ID người đang đăng nhập phải được xác định từ context đã xác thực và chính sách trên server. Đừng tin một tenant ID chỉ vì nó đi qua JSON Schema.

[Hướng dẫn authorization MCP](https://modelcontextprotocol.io/docs/tutorials/security/authorization) là nguồn kiểm tra cơ chế bảo vệ remote server. Sau bước xác thực, ứng dụng vẫn phải quyết định principal được phép đọc tài nguyên nào.

## 2. Đưa điều kiện quyền vào đường truy xuất

Một truy vấn minh họa, dùng tên bảng và placeholder giả định:

```sql
SELECT id, title
FROM documents
WHERE id = :document_id
  AND tenant_id = :authorized_tenant_id
  AND deleted_at IS NULL;
```

`authorized_tenant_id` phải do service xác định và kiểm tra membership. Các placeholder cần được bind bằng driver; không ghép trực tiếp chuỗi do model cung cấp. Nếu hỗ trợ tài liệu chia sẻ, thêm quy tắc chia sẻ đã được định nghĩa thay vì bỏ điều kiện tenant để “sửa” một ca không tìm thấy.

## 3. Kiểm tra những cặp dữ liệu gần giống nhau

Tạo dữ liệu giả cho hai tenant có tài liệu trùng tên, rồi thử:

1. Người dùng A đọc tài liệu của A.
2. Người dùng A gửi ID tài liệu của B.
3. Người dùng có membership đã bị thu hồi gọi lại tool.
4. Tài liệu đã bị xóa nhưng ID vẫn còn trong history.
5. Kết quả cache được tạo từ principal khác.

Ca cache dễ bị bỏ quên: nếu cache chứa dữ liệu có phạm vi quyền, thiết kế key và kiểm tra lại quyền trước khi trả kết quả. Không dùng cache key chỉ có câu hỏi tự nhiên cho mọi người dùng.

## 4. Thiết kế lỗi và log cùng nhau

Quyết định có phân biệt “không có quyền” với “không tồn tại” trên giao diện công khai hay không, rồi áp dụng nhất quán. Ở log nội bộ, giữ mã lỗi và request ID đủ để chẩn đoán, hạn chế nội dung tài liệu và thông tin nhận dạng không cần thiết.

## 5. Giữ kiểm tra quyền ngoài prompt

Một câu trong system prompt có thể hướng dẫn model chọn tool đúng, nhưng không thực thi điều kiện truy cập. Ranh giới thực nằm ở service, database và credential được cấp. Mẫu [tool Python chỉ đọc](/blog/mcp-server-python-tool-chi-doc) bắt đầu bằng dữ liệu giả để có thể kiểm tra các tình huống này mà không chạm hệ thống thật.
