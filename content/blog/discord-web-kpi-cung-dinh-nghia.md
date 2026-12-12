Một dashboard web và bot Discord cùng đọc database vẫn có thể hiển thị KPI khác nhau nếu chúng dùng kỳ, bộ lọc hoặc thời điểm đọc khác nhau. Trong hồ sơ Life of Study, việc hợp nhất truy vấn dashboard đi cùng yêu cầu giữ tính nhất quán giữa bot và web.

## 1. Chốt định nghĩa trước khi so con số

Một hợp đồng KPI cần ghi kỳ bắt đầu/kết thúc, múi giờ, người thuộc phạm vi, loại session được tính và quy tắc miễn/giảm. Nếu một bên tính tuần theo UTC còn bên kia theo giờ Việt Nam, cùng câu SQL tổng vẫn có thể dùng hai cửa sổ khác nhau.

Ví dụ hợp đồng đề xuất:

```text
metricVersion: kpi-demo-v1
period: [startInclusive, endExclusive)
timezone: Asia/Ho_Chi_Minh
memberScope: cùng tập thành viên được phép xem
sessionScope: cùng định nghĩa thời lượng hợp lệ
```

Đây là mẫu mô tả, không phải tên các trường đang tồn tại trong database dự án.

## 2. Dùng cùng snapshot khi cần đối chiếu

Nếu dữ liệu thay đổi giữa hai lần đọc, sai biệt chưa chắc do công thức. [PostgreSQL transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) giải thích các mức cô lập; lựa chọn cần phù hợp với workload và kiểu truy vấn.

Case study Life of Study trong portfolio ghi nhận chuyển từ nhiều truy vấn tuần tự sang một nhóm truy vấn hợp nhất với snapshot repeatable-read. Bài này không chạy lại phép đo độ trễ hoặc suy ra sức chứa người dùng mới.

## 3. Chia sẻ logic ở đúng mức

Một lựa chọn là service dùng chung cho các phép tính; lựa chọn khác là một lớp truy vấn chuẩn được cả bot và web gọi. Dù tổ chức code thế nào, giữ version công thức và bộ ca đối chiếu để thay đổi ở một phía không âm thầm tạo một quy tắc mới.

Với dữ liệu tổng hợp, kiểm tra quyền trên phạm vi nhóm và thành viên. Chỉ tổng hợp dữ liệu không tự có nghĩa mọi người đều được phép xem.

## 4. Thử ở ranh giới của kỳ và trạng thái

Tạo dữ liệu giả sát nửa đêm, session đi qua ranh giới kỳ, bản ghi chưa hoàn tất và thành viên được giảm KPI. So từng ca, rồi mới so tổng dashboard. Khi có cache, ghi snapshot/version liên quan để biết hai kết quả đang so cùng dữ liệu hay không.

## 5. Giữ đường cập nhật bot có khả năng đối soát

Nếu thao tác trên web cần cập nhật thông điệp Discord, phải tính đến lỗi xảy ra sau khi database đã commit. Hồ sơ hiện có nêu transactional outbox; đó là chất liệu để phân tích riêng trách nhiệm ghi nghiệp vụ và gửi cập nhật.

Xem [case study Life of Study](/#case-supabase-query-latency-optimization-life-of-study). Đây là dự án được nêu trong hồ sơ; không tự đồng nhất nó với tên bot khác khi chưa có bằng chứng.
