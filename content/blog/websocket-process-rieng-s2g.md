Một trang web có thể được dựng theo request, còn phòng học realtime giữ kết nối và trạng thái trong thời gian dài hơn. Trong hồ sơ S2G, Express/Socket.IO được tách thành runtime riêng cho phòng học và timer. Bài này dùng lựa chọn đó làm bối cảnh để review kiến trúc, không coi nó là cấu trúc bắt buộc cho mọi ứng dụng Next.js.

## 1. Liệt kê công việc của kết nối

Xác định sự kiện nào chỉ để hiển thị, sự kiện nào thay đổi quyền sở hữu session và sự kiện nào phải được lưu. Presence tức thời và bản ghi thời lượng học có thể có yêu cầu độ bền khác nhau.

Trước khi chọn hạ tầng, đọc [giới hạn Vercel Functions](https://vercel.com/docs/functions/limitations) của runtime và sản phẩm bạn định dùng. Không suy ra khả năng giữ WebSocket của mọi sản phẩm trên cùng một nền tảng từ giới hạn của một loại function.

## 2. Tách quyền phòng khỏi tên event

Một event `join-room` cần xác thực principal và kiểm tra quyền tham gia room. Client gửi đúng room ID chưa chứng minh nó thuộc phòng đó. Khi membership thay đổi, quyết định kết nối đang mở phải được xử lý ra sao.

Thiết kế đề xuất cho một event có tác dụng bền:

```text
Nhận event → xác thực phiên → kiểm tra quyền phòng
           → kiểm tra version/session owner
           → thay đổi trạng thái → ghi nhận → gửi phản hồi
```

Đây là sơ đồ review, không phải mô tả từng handler trong source S2G.

## 3. Chuẩn bị cho việc mất và gửi lại sự kiện

[Socket.IO delivery guarantees](https://socket.io/docs/v4/delivery-guarantees/) phân biệt thứ tự sự kiện với bảo đảm giao nhận. Ứng dụng cần thiết kế thêm nếu một sự kiện nghiệp vụ không được phép mất hoặc thực hiện lặp.

Khi reconnect, lấy snapshot có phiên bản và xác nhận session còn hiệu lực. Đừng cộng lại thời lượng chỉ vì client gửi lại thao tác start cũ. Event ID, session ID và version cần có ý nghĩa rõ ràng trong mô hình nghiệp vụ.

## 4. Khi tăng số process, xem lại memory dùng chung

Một map trong memory chỉ thuộc process đó. Nếu nhiều worker xử lý cùng phòng, cần xác định nơi lưu trạng thái, cách phát sự kiện và cơ chế chặn cập nhật xung đột. Không chỉ thêm process rồi mặc định dữ liệu tự nhất quán.

## 5. Kiểm tra từ góc nhìn người học

Thử mất mạng, mở cùng tài khoản ở hai thiết bị, cho điện thoại ngủ và thu hồi quyền phòng. Quan sát timer hiển thị, session đã lưu và trạng thái kết nối riêng biệt.

Hồ sơ [S2G trong portfolio](/#projects) cung cấp bối cảnh runtime và timer. Đọc tiếp [timer khi điện thoại ngủ](/blog/s2g-timer-reconnect-dien-thoai-ngu) để xem phần phục hồi trạng thái cần kiểm tra.
