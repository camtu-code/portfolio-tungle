AI agent có thể tiếp tục tạo thay đổi ngay cả khi mô tả vấn đề chưa đủ rõ. Có lúc bước tiếp theo tốt nhất là dừng chuỗi sửa, đọc một phần source và dựng lại ví dụ nhỏ. Bài này là một checklist tự review, không phải lời khuyên bỏ công cụ khi gặp lỗi đầu tiên.

## 1. Nhận biết vòng lặp chưa tạo hiểu biết mới

Các dấu hiệu cần xem lại gồm cùng lỗi quay lại sau vài lần sửa, diff mở sang nhiều phần không liên quan hoặc không ai giải thích được vì sao một thay đổi cần thiết. Trước khi gửi prompt mới, ghi một input cụ thể còn sai và kết quả mong đợi.

Nếu chưa có ca tái hiện, agent có thể đang tối ưu theo một mô tả mơ hồ. Thu hẹp task giúp cả người và công cụ biết điều gì cần được xác nhận.

## 2. Đọc từ một điểm vào tới một kết quả

Chọn một handler, một hàm xử lý hoặc một component. Theo input qua các bước validation, quyền và lưu dữ liệu. Ghi nơi trạng thái thay đổi và các giả định được dùng.

```text
Input đang xét:
Điểm vào:
Điều kiện trước khi xử lý:
Nơi thay đổi trạng thái:
Output quan sát được:
Một giả thuyết cần thử:
```

Bạn không cần hiểu toàn bộ repo trong một buổi. Cần đủ hiểu để dự đoán kết quả của một thay đổi nhỏ và kiểm tra dự đoán đó.

## 3. Cho agent làm việc với phần đã rõ

Sau khi có ví dụ, nhờ agent giải thích một nhánh hoặc đề xuất một phép thử cụ thể. Yêu cầu giữ phạm vi và báo bằng chứng. [AGENTS.md theo phiên bản](/blog/agents-md-nextjs-doc-dung-phien-ban) giúp tránh lỗi API cũ, nhưng nó không thay thế việc hiểu luồng nghiệp vụ.

Nếu cần một thư viện mới, xác định vấn đề mà thư viện giải quyết và chi phí tích hợp. Thêm dependency chưa tự giải thích được nguyên nhân lỗi hiện tại.

## 4. So diff với giả thuyết

Hỏi mỗi thay đổi liên quan thế nào tới ca tái hiện. Nếu code bù cho dữ liệu sai ở tầng khác, có thể cần sửa hợp đồng thay vì thêm điều kiện ở giao diện. Chạy ca lỗi và những ca gần kề sau khi thay đổi.

## 5. Ghi điều đã hiểu trước khi tiếp tục

Viết vài dòng về nguyên nhân, điều kiện xảy ra và cách kiểm tra. Nếu vẫn chưa biết, giữ giả thuyết dưới đúng nhãn giả thuyết. Một câu trả lời “chưa xác định” có bước thử tiếp theo hữu ích hơn kết luận chắc chắn nhưng không tái hiện được.

Tham khảo [kế hoạch học từ một lỗi dự án](/blog/mot-tuan-hoc-ai-tu-loi-du-an) để biến điểm dừng này thành một phiên học có đầu ra cụ thể.
