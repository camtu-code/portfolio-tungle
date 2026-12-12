Giới hạn một người dùng gửi mười request không nói rõ mỗi request có bao nhiêu token, tool call hoặc lần retry. Muốn kiểm soát ngân sách, cần đặt tên cho từng loại giới hạn và biết request đang chạy đã chiếm phần nào trong quỹ dùng chung.

## 1. Tách ba đơn vị tính

Request đo số thao tác được nhận. Token hoặc đơn vị usage phản ánh đầu vào/đầu ra theo provider. Tiền là phép quy đổi theo model, loại usage và bảng giá tại thời điểm dùng. Không cộng ba con số như thể chúng cùng một đơn vị.

[OWASP về Unbounded Consumption](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/) nêu rate limit và quota như những lớp kiểm soát. Việc thiết kế một trần tiền còn cần tính đến các lượt đang xử lý và dữ liệu usage trả về muộn.

## 2. Đặt trước ngân sách trong một giao dịch

Một mô hình minh họa dùng đơn vị chi phí nội bộ nguyên, không phải giá API thật:

```text
Trần kỳ: 1000 đơn vị giả định
Đã đối soát: 400
Đang đặt trước: 300
Request mới cần đặt trước: 350

400 + 300 + 350 > 1000 → không nhận request mới
```

Nếu chỉ so `đã dùng + request mới`, hai request đồng thời có thể cùng được nhận trước khi usage của nhau được ghi. Bước kiểm tra và đặt trước phải nguyên tử trong kho dùng chung, không dựa trên biến memory của từng instance.

## 3. Đối soát khi tác vụ kết thúc

Thiết kế sổ có reservation ID, principal, model, ước tính, trạng thái và usage thực nếu có. Khi nhận kết quả, chuyển từ phần đặt trước sang phần đã dùng đúng một lần. Nếu usage chưa biết, dùng trạng thái chờ đối soát và chính sách bảo thủ đã được định nghĩa.

Reservation bị treo cần một quy trình xử lý, nhưng hết thời hạn chờ không chứng minh provider ngừng tính phí. Giữ dấu vết đủ để tra cứu thay vì tự xóa toàn bộ khoản đặt trước ngay sau timeout.

## 4. Thử cạnh tranh và các đường lỗi

Cho hai request cùng tranh phần ngân sách còn lại; kiểm tra tổng phần được nhận. Sau đó thử worker chết, callback lặp, request bị hủy và provider không trả usage. Xác nhận một kết quả không bị cộng hai lần và một reservation không bị giải phóng sai.

Đây là mô hình thiết kế, không phải tuyên bố Carevia đã có một hard cap tài chính hoàn chỉnh. Hồ sơ Lab còn nêu giới hạn về quota chia sẻ và chi phí ước tính.

## 5. Tối ưu sau khi biết chi phí đến từ đâu

Ghi số lần thử, model và giai đoạn xử lý để tìm chỗ tốn phí. Rút prompt nhưng làm tăng lỗi hoặc retry có thể không giúp tổng ngân sách. Tham khảo [bài chi phí AI hiện có](/blog/kiem-soat-chi-phi-api-ai-carevia) và [đánh giá prompt trên bộ ca cố định](/blog/danh-gia-prompt-model-bo-kiem-thu-co-dinh).
