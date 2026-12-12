Khi làm hệ thống thi trực tuyến, rất dễ bắt đầu với câu hỏi: dùng model nào để phát hiện khuôn mặt? Nhưng câu hỏi kiến trúc xuất hiện sớm hơn: model sẽ chạy trên máy học sinh hay trên hạ tầng mình kiểm soát?

Trong hồ sơ kỹ thuật của CogniAssess, pipeline TensorFlow.js/COCO-SSD trên trình duyệt đã được thay bằng dịch vụ Python/OpenCV phía server. Bài này nhìn lại quyết định đó ở mức kiến trúc; không đưa ra tỷ lệ phát hiện gian lận hoặc sức chứa lớp học chưa được đo.

## 1. Chạy model trên trình duyệt có những đánh đổi gì?

TensorFlow.js hỗ trợ trình duyệt và có các backend tính toán khác nhau. Tài liệu của thư viện lưu ý về giới hạn thiết bị, bộ nhớ tensor và việc tránh chặn luồng giao diện khi đọc kết quả tính toán. [Hướng dẫn môi trường TensorFlow.js](https://www.tensorflow.org/js/guide/platform_environment)

Với một ứng dụng thi, mình sẽ đánh giá lựa chọn này qua bốn câu hỏi:

- Model tải về mất bao lâu trên mạng của người học?
- Giao diện làm bài có còn phản hồi tốt khi inference đang chạy?
- Kết quả thay đổi thế nào giữa laptop, điện thoại và các điều kiện ánh sáng?
- Khi có lỗi, hệ thống biết đó là lỗi camera, model hay đường truyền không?

Đây là các tiêu chí cần kiểm tra trên thiết bị thật, không phải kết luận rằng chạy model trên trình duyệt luôn kém hiệu quả.

## 2. CogniAssess đã chuyển phần nào sang server?

Theo bản rà soát kiến trúc ngày **01/11/2026** lưu trong hồ sơ dự án, trình duyệt gửi các ảnh JPEG có giới hạn sang worker Python. Worker dùng YuNet để phát hiện khuôn mặt và YOLOX-M cho người, điện thoại. Học sinh không cần tải neural model về trình duyệt.

Luồng khái quát có thể đọc theo bốn bước:

```text
Trình duyệt chụp khung hình có giới hạn
  → dịch vụ Python phân tích
  → chính sách xét bằng chứng theo thời gian
  → ghi nhận sự kiện để giáo viên xem xét
```

Phần mô tả hiện có trong [portfolio CogniAssess](/#projects) và [mã kỹ thuật được chọn lọc](https://github.com/griin-03/cogniassess-engineering). Bài viết không tái chạy model trên ảnh học sinh và không coi mô tả kiến trúc là một phép đánh giá độ chính xác mới.

## 3. Tách “không có khuôn mặt” khỏi “chưa có dữ liệu”

Không nhận được một frame hợp lệ không đủ để kết luận người học đã rời chỗ. Tương tự, một frame không thấy khuôn mặt chưa tự động chứng minh hành vi gian lận.

Thiết kế nên phân biệt các nhóm trạng thái:

| Trạng thái | Câu hỏi cần trả lời |
| --- | --- |
| Chưa có dữ liệu | Camera chưa sẵn sàng, chưa được cấp quyền hay request lỗi? |
| Frame không đủ điều kiện | Ảnh tối, mờ hoặc không thể xử lý? |
| Tín hiệu cần quan sát | Hiện tượng có kéo dài qua nhiều frame hợp lệ không? |
| Sự kiện cần xem lại | Bằng chứng nào hỗ trợ việc ghi nhận, ai có quyền đánh giá? |

Đây là bảng phân tích để thiết kế và review, không phải tên enum sao chép từ source. Nó giúp tránh gộp lỗi kỹ thuật vào cùng một đường xử lý với vi phạm.

## 4. Quyền camera và vòng đời phiên thi là một phần của tính năng

API `getUserMedia()` yêu cầu secure context và quyền truy cập của người dùng. Ứng dụng phải xử lý cả trường hợp bị từ chối quyền hoặc không có thiết bị phù hợp. [Tài liệu camera của MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

Checklist mình dùng để review luồng webcam:

1. Giải thích rõ trước khi yêu cầu quyền camera.
2. Có trạng thái chờ và thông báo lỗi đủ cụ thể để người học xử lý.
3. Chặn request cũ ghi đè trạng thái của phiên mới.
4. Kiểm tra việc đóng camera và dừng tác vụ khi kết thúc hoặc rời bài thi.
5. Xác định ai được xem bằng chứng, giữ trong bao lâu và xóa theo quy trình nào.

Không nên tuyên bố đã có đầy đủ chính sách lưu trữ chỉ vì model chạy được. Chính sách và cách thực thi cần được kiểm tra riêng.

## 5. Chuyển sang server cũng chuyển trách nhiệm vận hành

Server giúp tập trung phiên bản model và đường xử lý, nhưng kéo theo băng thông ảnh, tài nguyên inference, hàng đợi và tình huống worker không sẵn sàng. Khi tăng số phiên thi, phải đo độ trễ, tải và cách hệ thống phản hồi lúc quá tải.

Một báo cáo có ích cần ghi cấu hình máy, số phiên đồng thời, kích thước frame, nhịp gửi, thời lượng đo và tỷ lệ lỗi. Khi chưa có bộ số liệu đó, mô tả đúng phạm vi tính năng có giá trị hơn một lời hứa “chống gian lận chính xác”.

Bài học mình muốn giữ từ quyết định này: **vị trí chạy model phải đi cùng cách xử lý lỗi và cách con người xem xét bằng chứng**. Đây cũng là tinh thần khi [đặt giới hạn cho ứng dụng AI](/blog/kiem-soat-chi-phi-api-ai-carevia).
