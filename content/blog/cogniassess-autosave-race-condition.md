Người dùng sửa lần một, request lưu đang chạy; họ sửa lần hai trước khi phản hồi cũ trở về. Nếu giao diện thay bản nháp bằng toàn bộ response của lần một, phần vừa nhập có thể bị mất dù API báo thành công. Hồ sơ CogniAssess có ghi nhận việc xử lý nhóm lỗi autosave và phản hồi cũ này.

## 1. Phân biệt ba phiên bản

Giữ riêng bản nháp đang nhập, snapshot đã gửi và phiên bản server xác nhận. Một counter cục bộ có thể giúp nhận biết bản nháp đã đổi sau thời điểm gửi:

```text
Gửi snapshot với localRevision = 7
Người dùng sửa tiếp → localRevision = 8
Phản hồi của revision 7 về
→ ghi nhận lần lưu đó
→ không thay bản nháp revision 8 bằng snapshot cũ
```

Counter này là mô hình minh họa. Nó không thay thế version của bản ghi server khi hai tab hoặc hai người cùng sửa.

## 2. Server cũng cần điều kiện cập nhật

Một cách thiết kế là yêu cầu version trước khi ghi và chỉ cập nhật nếu bản ghi chưa đổi. Nếu version khác, trả trạng thái xung đột theo hợp đồng để client xử lý, thay vì lặng lẽ ghi đè.

Tình huống mẫu:

| Trạng thái | Hành vi đề xuất |
| --- | --- |
| Bản nháp không đổi sau gửi | Có thể đánh dấu đã lưu snapshot hiện tại |
| Bản nháp đã đổi tiếp | Giữ dữ liệu mới, tiếp tục hàng lưu cần thiết |
| Server có version mới hơn | Báo xung đột và cho cách phục hồi |
| Mất response | Kiểm tra trạng thái trước khi suy ra ghi thất bại |

## 3. Hủy request cũ chưa đủ

[AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) hỗ trợ hủy tác vụ ở phía gọi phù hợp, nhưng client dừng chờ không chứng minh server chưa ghi. Vì vậy, vẫn cần điều kiện version và cách đối soát request.

Nếu gửi các lần lưu tuần tự để đơn giản hóa, kiểm tra hàng đợi có giữ bản nháp mới nhất và không làm giao diện bị khóa trong lúc chờ. Lựa chọn phụ thuộc cách chỉnh sửa và yêu cầu cộng tác của sản phẩm.

## 4. Tạo ca tái hiện có thứ tự kiểm soát

Giữ response đầu trong mock, sửa tiếp dữ liệu rồi mới trả response cũ. Thử thêm phản hồi đảo thứ tự, lỗi mạng, rời trang và hai tab cùng lưu. Kiểm tra nội dung cuối, trạng thái “đã lưu” và version server riêng biệt.

## 5. Báo đúng phạm vi đã xác nhận

Case study này dựa trên hồ sơ kỹ thuật CogniAssess trong repo portfolio, không phải một lần tái chạy source dự án. Khi áp dụng vào ứng dụng khác, dùng ca tái hiện của chính nó. Đọc tiếp [giao task nhỏ cho agent](/blog/ai-agent-task-nho-kiem-tra-hoi-quy) để biến lỗi đảo thứ tự thành tiêu chí chấp nhận rõ ràng.
