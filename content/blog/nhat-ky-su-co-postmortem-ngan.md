Sau khi dịch vụ hoạt động lại, cảm giác muốn đóng task rất tự nhiên. Một ghi chú ngắn lúc đó có thể giữ những quan sát quan trọng để lần sau không bắt đầu từ đầu. Với side project, postmortem không cần dài nhưng cần phân biệt điều đã thấy, nguyên nhân được xác nhận và việc còn phải làm.

## 1. Ghi tác động trước khi kể thao tác sửa

Mở đầu bằng chức năng bị ảnh hưởng, phạm vi biết được và khoảng thời gian quan sát. Nếu chỉ một ca thử báo lỗi, đừng gọi đó là toàn hệ thống dừng. Nếu chưa có dữ liệu xác nhận người dùng bị ảnh hưởng, ghi điều chưa biết.

Tải [mẫu postmortem](/blog-examples/incident-template.md) để dùng cho một sự cố thực tế hoặc bài tập lab.

## 2. Tách timeline khỏi giả thuyết

Ví dụ giả định cho một webhook bị gửi lặp:

```text
T+0: quan sát cùng event xuất hiện hai lần
T+5: kiểm tra log và thấy hai execution
T+9: chưa xác định bên gửi retry hay worker tự thử lại
T+15: thêm phép thử để phân biệt hai đường
```

Các mốc này là dữ liệu minh họa, không phải lịch sử vận hành của dự án. Khi ghi sự cố thật, dùng thời gian kèm múi giờ và đường dẫn record phù hợp; không sao chép secret hoặc dữ liệu người dùng vào ghi chú công khai.

## 3. Mô tả cách xác nhận nguyên nhân

Một giả thuyết có ích cần một phép kiểm tra. Nếu nghi retry chồng, giữ nguyên input và thay đổi từng tầng trong lab. Nếu nghi race condition, điều khiển thứ tự response để tái hiện. Sau khi có bằng chứng, ghi điều kiện cần để lỗi xuất hiện.

Đừng chỉ ghi “đã restart và hết lỗi” như nguyên nhân. Restart có thể là cách phục hồi tạm thời, còn câu hỏi vì sao lỗi xảy ra vẫn chưa được trả lời.

## 4. Chốt một vài đầu việc có thể kiểm tra

Mỗi việc nên có người phụ trách hoặc trạng thái, tiêu chí hoàn thành và liên kết theo dõi. Ví dụ: thêm khóa idempotency, cảnh báo một loại lỗi hoặc một ca hồi quy. Chỉ đánh dấu xong khi có bằng chứng tương ứng.

Phân biệt phục hồi, sửa nguyên nhân và cải thiện quan sát. Ba việc có thể hoàn thành ở các thời điểm khác nhau.

## 5. Chuyển thành bài học công khai khi phù hợp

Làm sạch dữ liệu, giữ phạm vi kết luận và nêu phần chưa kiểm tra. Một bản mô tả có lỗi mẫu, lựa chọn và đánh đổi có thể nối sang case study trong portfolio. Đọc [retry của workflow AI](/blog/n8n-gemini-retry-kiem-soat-luot-goi) hoặc [autosave đảo thứ tự](/blog/cogniassess-autosave-race-condition) để thấy những ca phù hợp với ghi chú dạng này.
