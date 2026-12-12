Chọn local LLM hay API không chỉ là so giá token. Một bên dùng tài nguyên máy của bạn, một bên phụ thuộc dịch vụ bên ngoài; cả hai vẫn cần kiểm tra chất lượng và cách xử lý lỗi. Bài này đề xuất một bảng quyết định cho tác vụ đọc tài liệu cá nhân.

## 1. Chốt quyền sử dụng dữ liệu trước

Xác định tài liệu có được đưa ra ngoài máy không, ai cho phép và ứng dụng giữ bản sao ở đâu. Nếu có ràng buộc, kiểm tra toàn bộ pipeline, gồm telemetry, log và công cụ chuyển đổi tệp, không chỉ endpoint model.

[Ollama FAQ](https://docs.ollama.com/faq) là nơi đối chiếu cách vận hành. Với Gemini, đọc [hướng dẫn document processing](https://ai.google.dev/gemini-api/docs/document-processing) và điều kiện sử dụng phù hợp với tài khoản của bạn trước khi gửi dữ liệu.

## 2. So cùng một nhiệm vụ

Tạo một bộ tài liệu mẫu không riêng tư, câu hỏi và tiêu chí chấp nhận. Chẳng hạn trích tên mục, ngày được nêu trong tài liệu và một đoạn trích nguồn. Có cả câu không tìm thấy đáp án để kiểm tra khả năng từ chối.

| Tiêu chí | Cách ghi nhận |
| --- | --- |
| Đúng trường cần lấy | So với đáp án đối chiếu |
| Giữ nguồn | Đoạn trích có tồn tại trong tài liệu không? |
| Độ trễ | Cùng kích thước input, tách lượt đầu và lượt sau |
| Khả năng vận hành | Lỗi mạng, hết RAM, khởi động lại |
| Chi phí | Usage thực, thời gian và tài nguyên liên quan |

Không đặt hai pipeline vào cùng bảng tốc độ nếu một bên nhận PDF gốc còn bên kia nhận văn bản đã làm sạch mà không ghi sự khác biệt đó.

## 3. Tính chi phí theo workload của mình

Với API, dùng usage và bảng giá hiện hành của model đã chọn. Với local, ghi thời gian chạy, phần máy bị chiếm và công cài đặt/vận hành. Nếu đưa điện năng vào so sánh, đo hoặc nêu rõ giả định; không tự gán local là chi phí bằng không.

Để kiểm tra phương án, thử một số lượng tài liệu nhỏ đã định trước thay vì bật batch lớn rồi mới xem hóa đơn hoặc tình trạng máy.

## 4. Có thể chia tác vụ, nhưng cần hợp đồng dữ liệu

Một thiết kế có thể xử lý chuẩn hóa tệp tại local rồi chỉ gửi phần được phép tới API. Một thiết kế khác giữ toàn bộ local khi chất lượng đã đủ. Quyết định cần dựa trên kết quả cùng điều kiện, không phải nhãn “cloud” hay “offline”.

## 5. Lưu lý do chọn để còn đổi được

Ghi model, phiên bản, dữ liệu thử, giới hạn đã thấy và điều kiện sẽ khiến bạn xem lại quyết định. Chưa có kết quả đo trong bài để kết luận phương án nào thắng trên M1.

Tham khảo [cách đo Ollama](/blog/ollama-macbook-air-m1-chon-model) và [đánh giá prompt/model](/blog/danh-gia-prompt-model-bo-kiem-thu-co-dinh) để chuẩn bị phép so sánh của riêng bạn.
