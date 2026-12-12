Một VPS đủ chạy web, backend và một database nhỏ rất hấp dẫn khi làm đồ án hoặc sản phẩm cá nhân. Nhưng trước khi thiết kế cả hệ thống quanh một gói miễn phí, cần trả lời hai câu: tài khoản thực sự được cấp gì, và nếu mất máy thì phục hồi bằng cách nào?

Bài này là checklist chuẩn bị và vận hành, không phải công thức bảo đảm đăng ký thành công. Cấu hình **4 OCPU / 24 GB RAM** trong case study S2G là cấu hình đã được ghi nhận của dự án; nó không chứng minh một tài khoản mới sẽ được cấp cùng hạn mức miễn phí.

## 1. Kiểm tra hạn mức trước khi chọn kiến trúc

**Free Trial** là tín dụng dùng thử có thời hạn; **Always Free** là nhóm tài nguyên miễn phí trong hạn mức riêng. Không nên tính tài nguyên đang chạy bằng tín dụng dùng thử là cấu hình miễn phí có thể giữ lâu dài. [Giải thích của Oracle](https://www.oracle.com/cloud/free/faq/)

Tại thời điểm đối chiếu ngày **12/12/2026**, [tài liệu Always Free của Oracle](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) ghi Ampere A1 tương đương **2 OCPU / 12 GB RAM** cho tenancy Always Free. Đừng lấy con số 24 GB từ một hướng dẫn cũ làm ngân sách chắc chắn cho tài khoản mới.

Trước khi tạo máy, ghi lại shape, tổng tài nguyên được cấp và nhãn Always Free trong Console. Nếu thông tin tài khoản khác bài viết, hãy dùng hạn mức và điều kiện hiện trên tài khoản để kiểm tra lại chi phí.

## 2. Chuẩn bị đăng ký từ Việt Nam

Theo [FAQ đăng ký Oracle Cloud](https://www.oracle.com/cloud/free/faq/), thông tin liên hệ và thanh toán phải chính xác; mỗi người chỉ được có một tài khoản miễn phí. Oracle dùng thông tin thẻ để xác minh và có thể thực hiện khoản giữ chỗ tạm thời.

Checklist thực hành của mình cho bước này:

- Chuẩn bị email đang sử dụng và thông tin chủ tài khoản nhất quán.
- Đọc yêu cầu loại thẻ trên FAQ rồi hỏi ngân hàng nếu chưa rõ khả năng xác minh giao dịch.
- Lưu thông báo lỗi, thời điểm xảy ra và bước đang làm; che thông tin cá nhân trước khi gửi ảnh nhờ hỗ trợ.
- Nếu lỗi tiếp diễn, dùng kênh hỗ trợ đăng ký chính thức thay vì thử hàng loạt tài khoản.

Không có dữ liệu nào trong bài này đủ để kết luận một ngân hàng, một địa chỉ IP hay một khung giờ sẽ làm tăng tỷ lệ được duyệt.

## 3. Đăng ký Oracle Cloud Free Tier từng bước

Đây là luồng rút gọn từ [hướng dẫn đăng ký chính thức](https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signingup_topic-Sign_Up_for_Free_Oracle_Cloud_Promotion.htm). Tên nút có thể đổi theo ngôn ngữ giao diện.

1. Mở [trang đăng ký Oracle Cloud](https://signup.oraclecloud.com/), chọn quốc gia cư trú và nhập tên, email thật.
2. Hoàn thành CAPTCHA, chọn xác minh email rồi mở liên kết Oracle gửi.
3. Đặt mật khẩu theo yêu cầu trên form, tên cloud account và home region. **Home region không đổi được sau đăng ký.**
4. Điền địa chỉ, số điện thoại; thêm phương thức xác minh thanh toán và hoàn tất bước xác minh thẻ.
5. Đọc điều kiện, gửi yêu cầu tạo tài khoản. Chờ email chào mừng hoặc hướng dẫn tiếp theo.

Lưu tên cloud account cùng home region vào trình quản lý ghi chú bảo mật. Đừng chỉ lưu mật khẩu: khi đăng nhập lại, bạn còn cần xác định đúng tài khoản cloud.

### Mẹo trước khi gửi form

- **Đối chiếu thông tin:** kiểm tra họ tên chủ thẻ, địa chỉ thanh toán và số điện thoại thay vì điền vội bằng dữ liệu mẫu.
- **Chuẩn bị với ngân hàng:** hỏi thẻ có hỗ trợ loại giao dịch xác minh trực tuyến/quốc tế cần dùng hay không; kiểm tra trạng thái giao dịch trong ứng dụng ngân hàng khi bước xác minh lỗi.
- **Giữ phiên đăng ký gọn:** dùng trình duyệt đã cập nhật, mạng ổn định và một luồng đăng ký. Nếu form hiển thị lỗi, ghi lại trước khi tải lại hoặc thay đổi môi trường.
- **Phân biệt lỗi giao diện:** nếu cửa sổ xác minh không mở hoặc nút không phản hồi, kiểm tra thông báo chặn pop-up và extension trên riêng trang đăng ký. Đây là bước chẩn đoán trình duyệt, không phải mẹo vượt xét duyệt.
- **Không dựa vào tên ngân hàng:** chưa có bằng chứng trong bài để khẳng định một thẻ Visa/Mastercard của ngân hàng Việt Nam cụ thể chắc chắn đăng ký được.

Đây là các gợi ý chuẩn bị và chẩn đoán, không phải kết quả thử nghiệm tăng tỷ lệ được duyệt.

## 4. Thẻ xác minh được nhưng tài khoản vẫn chưa tạo xong?

Nên chia tình huống theo bước bị dừng, rồi thay đổi một yếu tố mỗi lần kiểm tra:

| Tình huống | Việc nên kiểm tra tiếp |
| --- | --- |
| Chưa nhận được email | Địa chỉ đã nhập, thư rác và liên kết xác minh mới nhất |
| Xác minh thẻ thất bại | Thông tin thanh toán, loại thẻ được chấp nhận và trạng thái giao dịch phía ngân hàng |
| Thẻ đã xác minh nhưng bước tạo tài khoản báo lỗi | Lưu thông báo, thời điểm và bước đã hoàn tất; gửi hỗ trợ đăng ký |
| Tài khoản đang chờ xử lý | Kiểm tra email/hướng dẫn đang có; không tự suy ra đã được duyệt chỉ từ giao dịch giữ chỗ |
| Đăng nhập Console được nhưng tạo máy thất bại | Kiểm tra shape, quota và capacity; đây là bước cấp tài nguyên |

Oracle không chấp nhận thẻ ảo, dùng một lần hoặc trả trước cho đăng ký Free Tier theo FAQ hiện hành. Thẻ debit cần thuộc loại hoạt động như credit card mà Oracle chấp nhận. Vấn đề đăng ký hoặc đăng nhập có thể gửi qua kênh Chat được nêu trong [FAQ hỗ trợ của Oracle](https://www.oracle.com/cloud/free/faq/).

Khi liên hệ hỗ trợ, có thể dùng mẫu ngắn sau, không kèm mật khẩu, CVV hoặc toàn bộ số thẻ:

```text
Tôi đang đăng ký tài khoản Free Tier đầu tiên.
Quốc gia và home region đã chọn:
Bước đang bị dừng:
Thông báo lỗi nguyên văn:
Thời điểm xảy ra, kèm múi giờ:
Email xác minh đã hoàn tất: có / chưa
Phía ngân hàng ghi nhận xác minh thẻ: có / chưa / chưa rõ
Ảnh chụp đã che thông tin cá nhân:
```

## 5. Thế nào là đăng ký thành công, và tạo VPS đầu tiên ra sao?

Mốc đầu tiên là vào được Console của tài khoản vừa tạo, thấy tenancy của mình và kiểm tra được usage. Mốc thứ hai là tạo được tài nguyên đúng hạn mức. [Hướng dẫn bắt đầu của Oracle](https://docs.oracle.com/en/learn/cloud_free_tier/index.html)

Với máy Linux, [tutorial chính thức](https://docs.oracle.com/en-us/iaas/Content/Compute/tutorials/first-linux-instance/overview.htm) đi qua compartment, VCN/subnet, tạo instance và kết nối SSH. Checklist rút gọn:

1. Vào **Compute → Instances → Create Instance** trong đúng region/compartment.
2. Chọn image tương thích ARM, shape `VM.Standard.A1.Flex` và tài nguyên nằm trong hạn mức đã kiểm tra. Xem lại nhãn Always Free cùng các mục lưu trữ trước khi tạo.
3. Chọn mạng và cấu hình đường truy cập phù hợp. Giữ private key của cặp SSH key ở nơi riêng; chỉ cung cấp public key cho máy.
4. Chờ instance chạy rồi kiểm tra kết nối SSH. Với image Ubuntu, username mặc định là `ubuntu`; Oracle Linux dùng `opc`.

Ví dụ kết nối từ macOS/Linux dưới đây dùng địa chỉ minh họa; thay đường dẫn key và IP bằng thông tin máy của bạn:

```bash
chmod 400 ./oracle-arm.key
ssh -i ./oracle-arm.key ubuntu@203.0.113.10
```

Nếu SSH chưa vào được, kiểm tra đúng username, key, IP, route và rule truy cập thay vì tạo lại toàn bộ tài khoản. Vào được Console chưa bảo đảm region còn capacity cho máy bạn muốn.

## 6. Tách lỗi đăng ký khỏi lỗi hết capacity

Tài khoản tạo được nhưng không khởi tạo được máy là một tình huống khác. Oracle mô tả `out of host capacity` là thiếu tài nguyên tạm thời trong home region và gợi ý thử availability domain khác nếu có, hoặc chờ rồi thử lại. [Hướng dẫn xử lý của Oracle](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)

Để dễ chẩn đoán, có thể ghi nhật ký riêng:

```text
Ngày kiểm tra:
Home region:
Shape và cấu hình yêu cầu:
Availability domain:
Thông báo lỗi:
Bước thử tiếp theo:
```

Đừng đồng nhất việc chuyển sang tài khoản trả phí với một bước sửa lỗi không có rủi ro chi phí. Cần đọc lại tài nguyên đang dùng và dự toán trước khi quyết định.

## 7. “Giữ sống” nên bắt đầu bằng khả năng phục hồi

Oracle có chính sách thu hồi máy Always Free được xác định là idle. Vì vậy, kế hoạch vận hành cần tính đến khả năng máy bị thu hồi, thay vì dựa vào việc tạo tải giả. [Chính sách idle compute](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)

Với một dự án cá nhân, mình ưu tiên chuẩn bị các đầu việc sau:

1. Lưu cấu hình triển khai và phiên bản ứng dụng để dựng lại máy.
2. Sao lưu database sang nơi độc lập với ổ đĩa của VPS.
3. Thử phục hồi một bản sao lưu vào môi trường riêng.
4. Ghi rõ cách cập nhật DNS khi phải thay máy.
5. Theo dõi dung lượng ổ, tình trạng dịch vụ và ngày kiểm tra backup gần nhất.

Backup chỉ nằm trên chính máy đang chạy ứng dụng chưa giải quyết được tình huống mất máy.

## 8. Miễn phí hạ tầng vẫn cần ngân sách vận hành

Hãy lập một bảng riêng cho compute, lưu trữ, domain, email, backup và API AI. Với mỗi dòng, ghi hạn mức đã kiểm tra, điều kiện chuyển sang trả phí và cách dừng sử dụng. Bảng này hữu ích hơn một lời khẳng định “deploy không tốn đồng nào”.

Khi đã có máy ARM, bước tiếp theo là [kiểm tra Docker image, giới hạn RAM và log](/blog/docker-vps-arm-toi-uu-tai-nguyen). Bạn cũng có thể xem [case study hợp nhất dữ liệu S2G trên Oracle ARM](/#case-oracle-vps-24gb-mariadb-production-architecture) để hiểu một lựa chọn triển khai cụ thể, cùng trách nhiệm vận hành đi kèm.
