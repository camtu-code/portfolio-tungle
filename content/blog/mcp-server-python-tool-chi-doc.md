Một tool đầu tiên nên đủ nhỏ để hiểu được dữ liệu nào đi vào và dữ liệu nào được trả ra. Ví dụ dưới đây là hàm Python tra cứu ghi chú từ dữ liệu giả, phù hợp để bọc thành MCP tool sau khi chọn SDK. Nó minh họa lớp nghiệp vụ; chưa phải một MCP server có transport và xác thực hoàn chỉnh.

## 1. Thiết kế hợp đồng trước khi chọn SDK

Tool nhận từ khóa và số kết quả tối đa. Danh tính người dùng phải đến từ lớp xác thực của server, không lấy từ một trường do model tự điền. Đầu ra chỉ chứa ID và tiêu đề cần cho màn hình tra cứu.

```python
NOTES = [
    {"id": "n1", "owner": "u1", "title": "Docker ARM"},
    {"id": "n2", "owner": "u2", "title": "Docker backup"},
]

def search_notes(principal_id, query, limit=5):
    # principal_id phải do adapter xác thực cung cấp.
    if not principal_id:
        raise PermissionError("Authentication required")
    if not isinstance(query, str) or not 1 <= len(query.strip()) <= 120:
        raise ValueError("Query must contain 1 to 120 characters")
    if type(limit) is not int or not 1 <= limit <= 10:
        raise ValueError("Limit must be between 1 and 10")
    term = query.strip().casefold()
    return [
        {"id": note["id"], "title": note["title"]}
        for note in NOTES
        if note["owner"] == principal_id
        and term in note["title"].casefold()
    ][:limit]

assert search_notes("u1", "docker") == [
    {"id": "n1", "title": "Docker ARM"}
]
assert search_notes("u3", "docker") == []
```

Có thể tải [hàm mẫu và các kiểm tra dữ liệu giả](/blog-examples/mcp_readonly_demo.py) rồi chạy bằng Python 3. File không cài SDK, mở server hoặc đọc database.

## 2. Bọc hàm thành tool có mô tả rõ

Trong [kiến trúc MCP](https://modelcontextprotocol.io/docs/learn/architecture), ứng dụng AI và server trao đổi capability qua giao thức. Khi tích hợp, chọn phiên bản SDK đang dùng rồi khai báo schema chỉ cho `query` và `limit`; lấy principal từ request context đã được xác thực.

Mô tả tool nên nói rõ đây là tìm trong ghi chú người dùng được phép đọc, kết quả bị giới hạn và không có hành động sửa. Không đưa kết nối database hoặc credential vào schema công khai.

## 3. Thử quyền trước khi thử câu hỏi tự nhiên

Chạy trường hợp chưa đăng nhập, principal không có ghi chú, từ khóa quá dài và limit vượt ngưỡng. Sau đó mới thử câu hỏi từ ứng dụng AI để xem model chọn đúng tool và hiểu đúng kết quả hay chưa.

Kiểm tra quyền ở đây chỉ có giá trị nếu adapter không cho người dùng tự chọn principal. Khi thay dữ liệu mẫu bằng database, vẫn cần giới hạn truy vấn, tham số hóa và cấp tài khoản DB phù hợp.

## 4. Mở rộng theo nhu cầu quan sát được

Giữ log metadata như request ID, tên tool, thời lượng và trạng thái; đừng ghi toàn bộ ghi chú chỉ để debug. Nếu cần đọc nội dung chi tiết, thêm một hợp đồng rõ ràng cho hành động đó và kiểm tra lại quyền tại thời điểm đọc.

Tham khảo [khái niệm MCP server](https://modelcontextprotocol.io/docs/learn/server-concepts) và [bài kiểm tra scope theo người dùng](/blog/mcp-phan-quyen-du-lieu-theo-nguoi-dung). Mẫu này ưu tiên khả năng kiểm tra trước khi nối vào dữ liệu thật.
