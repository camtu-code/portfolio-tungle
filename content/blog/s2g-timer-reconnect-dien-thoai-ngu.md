Một timer cập nhật mỗi giây trên giao diện không có nghĩa ứng dụng phải lưu một bản ghi mỗi giây. Khi điện thoại ngủ hoặc mất mạng, vòng cập nhật có thể ngừng; hệ thống cần khôi phục trạng thái từ mốc đáng tin cậy thay vì đếm số lần callback đã chạy.

Hồ sơ S2G mô tả timer gắn với thời gian server, session theo thiết bị và cơ chế phục hồi. Bài này phân tích các bất biến cần giữ; công thức dưới đây là minh họa, không phải code trích nguyên từ dự án.

## 1. Phân biệt hiển thị với dữ liệu đã ghi nhận

Một snapshot mẫu cần cho biết session, trạng thái, tổng thời gian đã tích lũy, mốc bắt đầu đoạn đang chạy và version. Giao diện có thể tính lại số hiển thị từ snapshot:

```text
Nếu đang chạy:
  hiển thị = accumulated + max(0, estimatedServerNow - anchor)
Nếu tạm dừng:
  hiển thị = accumulated
```

Ước lượng thời gian server có sai số mạng. Giá trị hiển thị vì thế không tự trở thành dữ liệu hợp lệ để cộng KPI; server vẫn cần chính sách xác nhận session và giới hạn khoảng thời gian được ghi.

## 2. Reconnect phải lấy lại quyền sở hữu

Sau khi kết nối lại, hỏi server session còn hoạt động không, thuộc thiết bị nào và version nào mới nhất. Nếu người dùng đã mở ở một thiết bị khác, quyết định tiếp quản hoặc dừng phiên cũ phải do nghiệp vụ server xử lý.

Một event start cũ được gửi lại không được mặc định tạo thêm session. Tham khảo [Socket.IO delivery guarantees](https://socket.io/docs/v4/delivery-guarantees/) để phân biệt việc giữ thứ tự với việc xử lý giao nhận và gửi lại.

## 3. Chọn chính sách cho khoảng mất kết nối

Ghi rõ thời gian nào có thể được phục hồi, thời gian nào cần xác nhận và điều kiện nào làm session hết hiệu lực. Đây là quyết định sản phẩm: dữ liệu timer lưu được không phải bằng chứng độc lập về mức độ tập trung của người học.

Hồ sơ S2G cũng phân biệt session có thời lượng dương với bản ghi start chưa có thời gian. Khi báo cáo, giữ định nghĩa đó thay vì gọi mọi hàng trong bảng là một buổi học hoàn tất.

## 4. Thử bằng những chuỗi thao tác gần thực tế

Cho điện thoại ngủ rồi mở lại, ngắt mạng, thay đổi giờ máy, mở hai tab và bắt đầu trên thiết bị thứ hai. Với mỗi ca, kiểm tra ba thứ: số hiển thị, owner/version hiện tại và thời lượng thực sự được lưu.

Không kết luận “không bao giờ lệch” từ một lần thử trên desktop. Nếu đo sai lệch, ghi thiết bị, thời lượng mất kết nối và chính sách phục hồi áp dụng.

## 5. Giữ trách nhiệm của từng lớp

Browser hiển thị; process realtime điều phối; kho dữ liệu giữ kết quả bền theo chính sách. Khi thêm worker, xem lại trạng thái chia sẻ như trong [bài process realtime riêng](/blog/websocket-process-rieng-s2g). Bối cảnh dự án thật nằm trong [portfolio S2G](/#projects).
