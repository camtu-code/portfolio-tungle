Trong hồ sơ Carevia Lab, một lỗi tương thích lịch sử tool call chỉ lộ ra khi chuyển provider giữa một luồng xử lý. Gửi câu chào thành công không đi qua đường dữ liệu đó. Bài này phân tích cách chọn tình huống kiểm tra từ case study hiện có, không báo cáo một lượt đánh giá mới.

## 1. History có cấu trúc nhiều hơn lời hội thoại

Một lượt có tool có thể gồm yêu cầu gọi, ID liên kết, input và kết quả trả về. Các adapter provider cần diễn đạt đúng những thành phần mà API đích yêu cầu. Chuyển nguyên cấu trúc của provider trước sang provider sau có thể thất bại dù nội dung văn bản vẫn hợp lý.

Hồ sơ [Carevia Lab](https://cvia.sunstudy.app/case-study.html) ghi nhận việc bổ sung history adapter riêng cho provider sau khi phát hiện vấn đề này. Không nên suy ra rằng mọi lỗi fallback đều được xử lý bởi cùng một phép chuyển đổi.

## 2. Chọn một luồng tối thiểu có tool

Ví dụ thiết kế trung lập với SDK:

```text
Người dùng yêu cầu tra cứu
→ model chọn tool
→ server xác thực và chạy tool
→ lưu kết quả gắn với yêu cầu gọi
→ provider đầu lỗi
→ adapter tạo history phù hợp cho provider tiếp theo
→ model trả lời từ kết quả đã có
```

Trong luồng này, việc fallback không nên tự chạy lại một tool có tác dụng phụ chỉ vì bước tạo câu trả lời thất bại. Cần xác định tool đã hoàn tất hay chưa và kết quả có thể tái sử dụng không.

## 3. Kiểm tra theo thời điểm lỗi

| Thời điểm | Điều cần quan sát |
| --- | --- |
| Trước khi model chọn tool | Có thể thử provider khác trong ngân sách còn lại không? |
| Sau khi chọn, trước khi tool hoàn tất | Ai sở hữu tác vụ đang chạy? |
| Sau khi tool hoàn tất | Kết quả có được giữ và gắn đúng ID không? |
| Sau khi đã gửi một phần câu trả lời | Giao diện biết đó là kết quả chưa hoàn tất không? |

Thử lỗi giả lập trước để kiểm tra control flow. Nếu thử API thật, ghi model, ngày chạy, phạm vi, usage và điều kiện dừng; không lấy một lượt thành công làm bằng chứng cho mọi luồng.

## 4. Quan sát đủ nhưng không chép toàn bộ hội thoại vào log

Theo dõi request ID, provider, lần thử, giai đoạn lỗi và trạng thái tool. Với dữ liệu nhạy cảm, ưu tiên metadata và mẫu đã làm sạch. Thông tin này giúp phân biệt lỗi serialization, quota, timeout và lỗi nghiệp vụ.

## 5. Giữ giới hạn của kết luận

Một case regression đi qua tool history xác nhận đúng đường đã thử. Nó chưa chứng minh provider luôn khôi phục được hoặc ngân sách không vượt mức. Đọc [bài timeout và idempotency](/blog/ai-tool-timeout-huy-tac-vu-idempotency), rồi nối với [sổ ngân sách API](/blog/quota-request-token-ngan-sach-api-ai) để kiểm tra cả trạng thái lẫn chi phí.
