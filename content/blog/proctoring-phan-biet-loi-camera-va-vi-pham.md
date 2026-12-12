Không thấy khuôn mặt trong một frame và không nhận được frame là hai quan sát khác nhau. Nếu hệ thống đưa cả hai vào cùng bộ đếm vi phạm, lỗi mạng hoặc camera có thể bị diễn giải thành hành vi của người học. Bài này xây một state machine minh họa để review luồng giám sát.

## 1. Đặt tên cho trạng thái dữ liệu

Ví dụ thiết kế:

```text
waiting_permission → ready
ready → frame_valid → clear hoặc signal_observed
ready → frame_missing / low_quality / transport_error
signal_observed → sustained_signal hoặc clear
```

Đây không phải tên enum chép từ source CogniAssess. Mục đích là buộc mỗi quan sát có đường xử lý rõ ràng, trước khi quyết định có ghi một sự kiện cần xem lại hay không.

## 2. Gắn bằng chứng với cửa sổ thời gian

Một tín hiệu kéo dài cần được tính trên các frame đủ điều kiện theo chính sách. Khi có khoảng mất dữ liệu, xác định cửa sổ có dừng, reset hay chuyển trạng thái chưa rõ; không nối hai frame cách xa nhau thành bằng chứng liên tục một cách mặc định.

Không tự chọn ngưỡng từ một video demo rồi gọi đó là ngưỡng phù hợp cho mọi thiết bị. Cần bộ tình huống có điều kiện ánh sáng, thiết bị và chất lượng mạng được ghi rõ.

## 3. Quyền camera là một nhánh riêng

[MDN getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) mô tả quyền và lỗi truy cập thiết bị. Giao diện cần phân biệt đang chờ quyền, bị từ chối, không có thiết bị và camera đã sẵn sàng.

Khi người học kết thúc bài hoặc rời màn hình, kiểm tra việc đóng stream và dừng tác vụ gửi frame. Một response của phiên cũ không được phép thay đổi trạng thái phiên đang hoạt động.

## 4. Giáo viên cần hiểu nguồn gốc sự kiện

Một sự kiện nên có loại quan sát, thời điểm, phạm vi bằng chứng và trạng thái kỹ thuật liên quan. Việc model phát hiện đối tượng không tự chứng minh ý định gian lận. Quyền xem, thời hạn lưu và cách xóa bằng chứng cần được định nghĩa riêng.

Hồ sơ CogniAssess mô tả chuyển phân tích sang Python/OpenCV và có xét tín hiệu theo thời gian. Bài này không đánh giá lại ảnh học sinh, không công bố độ chính xác hoặc một chính sách lưu dữ liệu mới của dự án.

## 5. Kiểm tra các đường không có vi phạm

Thử từ chối quyền, ảnh tối, request timeout, worker không sẵn sàng và nhận response quá muộn. Xác nhận chúng không tự tăng bộ đếm vi phạm chỉ vì chưa có dữ liệu hợp lệ. Sau đó thử tín hiệu liên tục trên dữ liệu mẫu có quyền dùng.

Đọc [case study chuyển từ TensorFlow.js sang server](/blog/cogniassess-tensorflowjs-proctoring-server) để đặt state machine này trong bối cảnh kiến trúc.
