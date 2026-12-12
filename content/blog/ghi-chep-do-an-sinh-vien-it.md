Đến lúc chuẩn bị demo, phần khó đôi khi không phải mở ứng dụng lên. Khó hơn là nhớ vì sao mình chọn cách này, lỗi nào đã sửa và phần nào vẫn chưa làm xong.

Mình thích xem ghi chú đồ án như một cuốn sổ làm nghề nhỏ: đủ ngắn để viết đều, đủ cụ thể để vài tuần sau vẫn hiểu. Bài này là một phương pháp đề xuất cho sinh viên IT, không phải câu chuyện về điểm số hay thành tích chưa được ghi nhận.

## Một ghi chú sau mỗi quyết định quan trọng

Không cần nhật ký dài cho mọi buổi code. Chỉ cần ghi khi thay đổi một thứ ảnh hưởng đến cách hệ thống hoạt động: đổi database, tách backend, thêm AI, thay cách đăng nhập hoặc sửa một lỗi khó tái hiện.

Mẫu mình gợi ý gồm năm dòng:

```text
Bài toán: điều gì đang gây khó khăn?
Quyết định: mình chọn cách xử lý nào?
Lý do: vì sao phù hợp với giới hạn hiện tại?
Đánh đổi: mình chấp nhận mất hoặc chưa giải quyết điều gì?
Kiểm tra: đã thử bằng dữ liệu và tình huống nào?
```

Ví dụ minh họa: “Tách worker xử lý tài liệu để request web không phải chờ toàn bộ công việc. Đổi lại, cần trạng thái tiến trình và cách xử lý job lỗi.” Đó mới là lý do; câu “dùng microservice vì hiện đại” chưa giải thích được lựa chọn.

## Chuẩn bị demo bằng ba luồng

Mình sẽ chuẩn bị một luồng thành công, một luồng lỗi và một cách phục hồi. Với chức năng nhập đề thi, chúng có thể là tệp hợp lệ, tệp sai định dạng và thao tác thử lại sau khi dịch vụ xử lý không sẵn sàng.

Mỗi luồng nên có dữ liệu mẫu không chứa thông tin riêng tư, các bước thao tác và điều mình muốn người xem nhận ra. Nếu cần mạng hoặc API bên ngoài, ghi rõ phụ thuộc đó để có phương án trình bày khi kết nối lỗi.

Một bản demo có lỗi được giải thích rõ thường hữu ích cho cuộc trao đổi kỹ thuật: người xem có thể hỏi về quyết định, giới hạn và hướng cải thiện thay vì chỉ nhìn giao diện.

## Dùng AI để tự kiểm tra khả năng giải thích

Sau khi hoàn thành một phần, thử nhờ AI hỏi lại như người review:

```text
Dựa trên phần mô tả dưới đây, hãy hỏi tôi từng câu về:
- lý do chọn kiến trúc;
- dữ liệu và quyền truy cập;
- tình huống lỗi;
- cách kiểm tra kết quả;
- giới hạn còn lại.
Đừng tự bổ sung tính năng hoặc kết quả mà tôi chưa nêu.
```

Nếu không trả lời được vì sao một đoạn code tồn tại, hãy đọc lại thay đổi và thử một ví dụ nhỏ. Có được code chạy là một mốc; giải thích và sửa được nó là mốc tiếp theo.

## Chọn công cụ theo việc cần làm

[GitHub Student Developer Pack](https://education.github.com/pack) tập hợp ưu đãi và tài nguyên dành cho sinh viên. Quyền lợi và điều kiện của từng đối tác có thể thay đổi, nên kiểm tra trực tiếp trước khi đăng ký hoặc đưa vào kế hoạch đồ án.

Mình sẽ chọn công cụ theo một nhu cầu đang có: quản lý source, triển khai bản demo, theo dõi lỗi hoặc cộng tác nhóm. Với mỗi dịch vụ, ghi lại ngày hết ưu đãi, giới hạn sử dụng, điều kiện thanh toán và cách xuất dữ liệu. Đăng ký nhiều công cụ chưa giúp dự án tiến lên nếu chưa có một luồng sử dụng rõ ràng.

## Biến ghi chú thành một case study nhỏ

Cuối đồ án, chọn một quyết định đáng kể nhất rồi ghép lại: bối cảnh, vấn đề, cách làm, kiểm tra và giới hạn. Kèm ảnh hoặc đoạn mã phù hợp; chỉ thêm số liệu khi còn biết chúng được đo khi nào và trong điều kiện nào.

Nếu cần một ví dụ về cách kể câu chuyện từ quyết định kiến trúc, đọc [bài CogniAssess chuyển phân tích webcam sang server](/blog/cogniassess-tensorflowjs-proctoring-server). Chất liệu cho portfolio không nhất thiết phải là một dự án mới. Nhiều khi nó nằm trong phần giải thích mình đã ghi lại sau một lần sửa lỗi.
