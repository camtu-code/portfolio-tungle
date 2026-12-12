Một request chat nhìn đơn giản trên giao diện có thể tạo ra nhiều lượt gọi model: lượt đầu, tool call, retry rồi fallback sang provider khác. Vì vậy, đếm request HTTP chưa đủ để hiểu chi phí của một tính năng AI.

Carevia Lab là phần mở rộng độc lập từ bản phát hành nhóm của Carevia. Case study công khai ghi nhận các công việc về policy guardrails, khôi phục provider và telemetry. Một giới hạn được nêu rõ: **giới hạn request chưa phải trần chi phí cứng**, và môi trường Lab vẫn chia sẻ quota provider. [Case study và bằng chứng Carevia Lab](https://cvia.sunstudy.app/case-study.html)

## 1. Phân biệt bốn loại giới hạn

Khi thiết kế một tính năng gọi LLM, mình muốn ghi rõ bốn ngân sách:

| Giới hạn | Điều cần kiểm soát |
| --- | --- |
| Đầu vào | Kích thước tài liệu, lịch sử hội thoại và dữ liệu được đưa vào model |
| Một lượt xử lý | Thời gian chờ, số bước tool và độ dài đầu ra |
| Người dùng | Tần suất gọi, quota theo kỳ và số tác vụ đồng thời |
| Toàn hệ thống | Số lượt gọi đang chạy và ngân sách chi tiêu được đối soát |

Đây là khung review đề xuất, không phải tuyên bố Carevia đã triển khai đủ mọi giới hạn trong bảng. OWASP cũng khuyến nghị kiểm soát đầu vào, rate limit và quota để giảm rủi ro tiêu thụ LLM không giới hạn. [OWASP: Unbounded Consumption](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/)

## 2. Timeout không chứng minh provider ngừng tính phí

Ở phía ứng dụng, có thể dùng signal để giới hạn thời gian chờ một request:

```ts
// Ví dụ minh họa cho một endpoint nội bộ, không phải source Carevia.
const response = await fetch(aiGatewayUrl, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ input }),
  signal: AbortSignal.timeout(15_000),
});

if (!response.ok) {
  throw new Error(`AI gateway returned ${response.status}`);
}
```

`AbortSignal.timeout()` tạo signal tự hủy sau khoảng thời gian chỉ định. [Tài liệu MDN](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static)

Con số 15 giây trong ví dụ là lựa chọn minh họa. Timeout ở client chỉ cho biết ứng dụng dừng chờ; muốn biết tác vụ upstream có dừng và còn phát sinh phí hay không, cần kiểm tra cơ chế hủy và usage của provider cụ thể.

Nếu cần trần chi phí chặt hơn, thiết kế phải tính cả việc đặt trước ngân sách cho request đang chạy, đối soát usage sau khi hoàn tất và xử lý đồng thời. Một biến đếm trong memory của từng serverless instance không đủ để bảo đảm ngân sách dùng chung.

## 3. Retry và fallback cần chung một ngân sách

Retry có thể giúp vượt lỗi tạm thời, nhưng cũng có thể nhân số lần gọi. Fallback tăng khả năng tiếp tục xử lý, đồng thời đưa thêm một đường lỗi và một cấu trúc giá cần theo dõi.

Từ case study Carevia, một bài học cụ thể là phải thử fallback **sau khi đã có tool history**. Một câu chào thành công chưa kiểm tra được việc chuyển lịch sử tool call giữa các provider. Hồ sơ Lab ghi nhận việc bổ sung history adapter riêng cho provider sau khi lộ lỗi tương thích. [Phân tích phục hồi provider của Carevia](https://cvia.sunstudy.app/case-study.html)

Khi review một pipeline tương tự, mình sẽ hỏi:

- Lỗi nào được retry, lỗi nào phải dừng ngay?
- Giới hạn số lần thử áp dụng cho từng provider hay toàn bộ lượt xử lý?
- Có thử lại một tool có tác dụng phụ không?
- Kết quả cũ có thể ghi đè một request mới hơn không?
- Khi hết ngân sách, người dùng nhận được trạng thái gì?

## 4. Đo đủ để biết tiền đi đâu

Mình đề xuất bắt đầu bằng metadata: request ID, model, thời lượng, số lần thử, trạng thái kết thúc và usage nếu provider trả về. Phải phân biệt usage thực với chi phí ước tính, đồng thời tránh ghi nguyên prompt hoặc dữ liệu riêng tư chỉ để tiện debug.

Để giảm prompt, hãy đo trước phần ngữ cảnh thực sự được dùng, giới hạn lịch sử theo tác vụ và kiểm tra lại chất lượng trên cùng một bộ tình huống. Prompt ngắn hơn nhưng gây thêm retry hoặc làm sai đầu ra chưa chắc tiết kiệm hơn.

## 5. Dùng AI agent dựng MVP cũng cần điểm dừng

Khi nhờ agent xây một tính năng AI, mình sẽ chia việc theo từng luồng nhỏ: nhập dữ liệu, xác thực, gọi model, kiểm tra đầu ra, hiển thị kết quả. Mỗi bước cần có ví dụ thành công, lỗi và cách quay lại phiên bản trước.

Một prompt giao việc có thể bắt đầu như sau:

```text
Mục tiêu: thêm một luồng xử lý tài liệu.
Đọc trước: cấu trúc hiện tại và quy ước của repo.
Phạm vi: một loại đầu vào, một endpoint, một màn hình kết quả.
Giới hạn: không đổi schema hoặc bật provider mới ngoài phạm vi.
Kiểm tra: dữ liệu sai, timeout, lỗi provider và request trùng.
Báo cáo: file thay đổi, kiểm tra đã chạy, giới hạn còn lại.
```

Đây là mẫu làm việc đề xuất, không phải bản prompt đã dùng để tạo toàn bộ Carevia. Một MVP tốt cần đủ nhỏ để hiểu và sửa được, nhất là khi đã bắt đầu phát sinh chi phí API.
