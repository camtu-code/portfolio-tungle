# Mở rộng chủ đề blog từ năng lực TungLeDev

Ngày đối chiếu: **12/12/2026**, thị trường định hướng: người đọc tiếng Việt.

**Trạng thái triển khai:** 40 mã A1–I8 trong tài liệu đã có bài Markdown hoàn chỉnh và metadata `PUBLISHED` ở `src/data/blog-expanded.ts`. Cộng với 5 bài ban đầu, blog hiện có 45 bài trong source. Các phần nói về thứ tự chuẩn bị bên dưới được giữ làm kế hoạch biên tập gốc; ví dụ công nghệ mới đã được viết dưới dạng hướng dẫn, không biến thành tuyên bố đã chạy production hoặc đã có benchmark. Việc đưa lên tên miền thật vẫn theo quy trình deploy của chủ website.

## Hướng nên ưu tiên

**Làm ứng dụng AI chạy được, kiểm tra được và kiểm soát được chi phí trên hạ tầng nhỏ.**

Định vị này nối được ba phần đã có trong hồ sơ: CogniAssess xử lý tài liệu và vận hành thi; Carevia làm việc với agent, policy và provider; S2G / Sun Study cùng Life of Study xử lý realtime, dữ liệu và hạ tầng. Có thể mở rộng sang MCP, coding agent, n8n và local AI bằng các demo riêng, ghi rõ phạm vi đã thử.

Tách hai nguồn độc giả:

- **Bài bắt đầu từ nhu cầu tìm kiếm:** một lỗi, thao tác hoặc quyết định cụ thể; có ví dụ chạy lại được, cấu hình, đầu vào/đầu ra và cách kiểm tra.
- **Bài chứng minh năng lực:** phân tích lựa chọn trong dự án thật; liên kết từ bài hướng dẫn đến case study và portfolio.

Một chủ đề có hoạt động phát triển mạnh chưa chứng minh nó có nhiều lượt tìm kiếm bằng tiếng Việt. Thứ tự ưu tiên dưới đây dựa trên độ phù hợp với hồ sơ, tính cụ thể của bài toán và chất liệu có thể chuẩn bị; không dựa trên search volume hoặc keyword difficulty chưa đo.

## Tín hiệu đã đối chiếu

1. **Coding agent và quy trình review:** GitHub Octoverse 2026 mô tả sự gia tăng công việc bắt đầu từ agent. Vercel đã công bố một thử nghiệm về cách cung cấp tài liệu qua `AGENTS.md`. Đây là cơ sở để ưu tiên bài về context, giới hạn phạm vi và kiểm chứng thay đổi; không suy rộng kết quả thử nghiệm Vercel thành hiệu quả của mọi repo. [GitHub Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/), [thử nghiệm AGENTS.md của Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals).

2. **MCP và vận hành tool:** roadmap MCP ngày 22/08/2026 tiếp tục tập trung vào giao tiếp agent, transport và quyền truy cập. Các bài cần ghi phiên bản SDK/spec đã dùng vì API có thể thay đổi. Đây là nhánh học và làm demo phù hợp với kinh nghiệm backend/guardrail, chưa phải một tính năng đã được xác nhận trong Carevia. [Roadmap chính thức của MCP](https://blog.modelcontextprotocol.io/posts/mcp-roadmap/).

3. **Coding agent theo hệ sinh thái công cụ:** Google vẫn cập nhật Antigravity trong năm 2026. Có thể làm bài dùng cùng một repo và tiêu chí chấp nhận để đánh giá một công cụ; chưa có cơ sở chọn công cụ “tốt nhất” nếu chưa thử cùng tác vụ. [Antigravity changelog](https://antigravity.google/docs/changelog/).

4. **AI trích xuất tài liệu thành dữ liệu có cấu trúc:** Gemini có tài liệu riêng cho PDF và structured output. Google lưu ý vẫn cần kiểm tra giá trị đầu ra ở phía ứng dụng, kể cả khi JSON đúng cấu trúc. Đây là cầu nối rõ nhất đến luồng nhập đề và trích dẫn trong CogniAssess. [Gemini document processing](https://ai.google.dev/gemini-api/docs/document-processing), [structured output và validation](https://ai.google.dev/gemini-api/docs/structured-output).

5. **Workflow automation tự host:** n8n có hướng dẫn Docker và các thông báo năm 2026 về AI Assistant trên bản tự host. Có thể nối với Oracle/Docker, nhưng cần dựng một môi trường thử trước khi viết bài thao tác hoặc báo tài nguyên sử dụng. [Cài n8n bằng Docker](https://docs.n8n.io/hosting/installation/docker/), [thông báo self-hosted AI Assistant](https://community.n8n.io/t/ai-assistant-on-self-hosted-n8n-easier-setup-in-2-35/308257).

6. **Local AI và đường truy cập dịch vụ:** tài liệu Ollama hỗ trợ Apple M series; Cloudflare có hướng dẫn Tunnel. Đây là cơ sở kỹ thuật cho hai nhánh thử nghiệm, chưa phải bằng chứng về lượng tìm kiếm hoặc tốc độ chạy trên chiếc Mac/VPS cụ thể của tác giả. [Ollama trên macOS](https://docs.ollama.com/macos), [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/).

## Nhìn nhanh kết quả tìm kiếm mẫu

Đã thử bốn nhóm truy vấn: `AGENTS.md Next.js tiếng Việt`, `MCP server là gì Python`, `Gemini PDF JSON tiếng Việt`, `n8n Oracle Cloud Việt`.

Các truy vấn AGENTS.md và MCP đã trả nhiều nội dung tiếng Việt. Vì vậy, không gọi chúng là ngách “chưa ai viết” hay “ít cạnh tranh”. Cơ hội biên tập đề xuất là một tác vụ hẹp có ví dụ và kiểm tra riêng, chẳng hạn tool chỉ đọc, lịch sử tool call khi fallback, hoặc JSON hợp schema nhưng sai nguồn.

Ví dụ nội dung xuất hiện trong lượt tìm kiếm: [hướng dẫn MCP/Python trên Học Python](https://hocpython.net/blog/mcp-server-la-gi-tu-viet-mcp-server-dau-tien-bang-python), [AGENTS.md trên OPCAIOS](https://opcaios.org/blog/agents-md-la-gi). Đây là ảnh chụp kết quả tìm kiếm tại một thời điểm, không phải báo cáo thứ hạng cố định hoặc phân tích toàn bộ đối thủ.

OpenSEO chưa có project cho `tungledev.id.vn` trong lượt kiểm tra. Không tạo project mới, không mua dữ liệu từ khóa và không lấy được số liệu Search Console qua công cụ đó. **Search volume Việt Nam, KD, mức tăng tìm kiếm và dự báo traffic: chưa xác lập.**

## Sáu bài nên chuẩn bị trước

| Ưu tiên | Bài đề xuất | Lý do phù hợp | Cần có trước khi xuất bản |
| --- | --- | --- | --- |
| 1 | AGENTS.md cho Next.js: giúp AI đọc đúng phiên bản và kiểm tra thay đổi | Repo portfolio đã có quy tắc đọc tài liệu Next.js cục bộ | Mẫu hướng dẫn rút gọn, một tác vụ và kết quả build/review có phạm vi |
| 2 | Gemini PDF sang JSON: kiểm tra câu hỏi trước khi đưa vào database | Nối trực tiếp vào CogniAssess; đã có bản nháp với slug riêng | Tệp mẫu được phép dùng, schema và ví dụ sai/đúng; cập nhật bản nháp hiện có |
| 3 | RAG có trích dẫn: phát hiện JSON đúng nhưng bằng chứng sai | Có chất liệu Light RAG và citation validation trong hồ sơ | Ví dụ nguồn C1/C2 đã làm sạch, ca đúng và ca không được chấp nhận |
| 4 | Carevia: vì sao fallback sau tool call khác một câu chào? | Có case study về provider history adapter | Mô tả luồng tối thiểu, giới hạn và link bằng chứng; tránh lặp bài chi phí AI hiện có |
| 5 | MCP server Python chỉ đọc: nối AI với dữ liệu mà không cho sửa | Mở sang MCP từ năng lực backend và policy | Một demo độc lập dùng dữ liệu giả, kiểm tra quyền và tham số; chưa gọi là production Carevia |
| 6 | n8n trên VPS ARM: webhook, backup và tài nguyên thực sự cần dùng | Nối được bài Oracle/Docker với workflow automation | Dựng lab riêng, ghi version, cấu hình, RAM/CPU, backup và restore; chưa hứa miễn phí toàn bộ |

## Kho 40 chủ đề: 32 kỹ thuật / 8 góc nhìn

Đây là danh mục biên tập mở rộng, có kế thừa một số ý tưởng từ danh sách trước. Các cụm từ khóa là **ứng viên**, chưa có số liệu tìm kiếm. Mỗi dòng là một góc bài, không mặc định cần một URL mới nếu đã có bài cùng mục đích tìm kiếm.

### A. AI coding agent và workflow — 4 bài kỹ thuật

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| A1 | AGENTS.md cho Next.js: tài liệu đúng phiên bản và lệnh kiểm tra | Repo hiện tại, mẫu file, tác vụ và diff cụ thể |
| A2 | AI sửa một tính năng nhưng làm hỏng phần khác: thu hẹp task và kiểm tra hồi quy | Một thay đổi thật có phạm vi, tiêu chí chấp nhận và kiểm tra giao diện |
| A3 | AGENTS.md, skill và MCP: đặt quy tắc, quy trình và tool ở đâu? | Đối chiếu tài liệu từng cơ chế và demo tách rõ vai trò |
| A4 | Dùng Antigravity hoặc coding agent dựng MVP: chia việc theo một luồng hoàn chỉnh | Thử một công cụ trên repo mẫu, lưu prompt, diff và phần phải sửa tay |

### B. MCP và kết nối ứng dụng AI — 4 bài kỹ thuật

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| B1 | MCP server Python chỉ đọc dữ liệu: thiết kế tool đầu tiên | Demo dữ liệu giả, phiên bản SDK, kiểm tra input và quyền |
| B2 | REST API đang chạy có cần thêm MCP không? | Một endpoint mẫu, so sánh cách gọi và nhu cầu người dùng tool |
| B3 | Tool gọi thành công nhưng đọc nhầm dữ liệu người khác: kiểm tra scope | Dataset giả đa người dùng và bộ kiểm tra truy cập chéo |
| B4 | Tool chạy lâu: timeout, hủy tác vụ và chống gọi lặp | Demo job độc lập, trạng thái tác vụ, phiên bản giao thức và log thử |

### C. Gemini, PDF và RAG — 4 bài kỹ thuật

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| C1 | Gemini PDF sang JSON cho đề thi: schema chỉ là bước đầu | Hoàn thiện bản nháp `cogniassess-gemini-nhap-de-thi-pdf`, tệp mẫu và validation |
| C2 | RAG có trích dẫn C1/C2: kiểm tra model có dùng đúng đoạn nguồn | Nguồn có quyền dùng, ví dụ trích dẫn đúng/sai và quy tắc xác nhận |
| C3 | PDF scan tiếng Việt: xử lý khi thiếu dấu, lệch bảng hoặc mất đáp án | Bộ tệp mẫu, kết quả từng trường hợp và thao tác giáo viên sửa |
| C4 | Import câu hỏi từ Excel/Word/PDF: giữ chung một schema và bước duyệt | Source hiện hành, mapper rút gọn và kiểm tra cùng quy tắc đầu ra |

### D. Agent reliability và chi phí AI — 4 bài kỹ thuật

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| D1 | Fallback provider sau tool call: lỗi chỉ xuất hiện khi đã có history | Case study Carevia, ví dụ tối thiểu đã làm sạch, giới hạn đã biết |
| D2 | Quota request, token và chi phí khác nhau thế nào? | Mở rộng bài chi phí AI hiện có; usage và phép tính minh họa ghi rõ giả định |
| D3 | Prompt injection trong tài liệu upload: model không được quyết định quyền | Tài liệu thử nhân tạo, policy và kết quả kiểm tra; không hứa chặn mọi tấn công |
| D4 | Đổi prompt hoặc model: so sánh trên cùng một bộ tình huống | Bộ đánh giá có quyền dùng, ngày chạy, model, tiêu chí và phạm vi |

### E. Hạ tầng cho automation — 4 bài kỹ thuật

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| E1 | n8n trên Oracle ARM: từ container đến webhook dùng được | Lab riêng, image/manifest tương thích, cấu hình và kết quả thử |
| E2 | Cloudflare Tunnel cho webhook: phân biệt URL public và quyền truy cập | Demo, rule truy cập và kiểm tra request hợp lệ/không hợp lệ |
| E3 | Workflow n8n gọi Gemini: retry có thể làm tăng chi phí ra sao? | Workflow export đã xóa credential, usage và lỗi giả lập |
| E4 | Backup workflow chưa đủ: thử phục hồi cả dữ liệu và cấu hình mã hóa | Lab restore, quy trình giữ khóa bí mật và kiểm tra sau phục hồi |

### F. Local AI và môi trường dev — 4 bài kỹ thuật

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| F1 | Ollama trên MacBook Air M1: chọn model bằng RAM và tác vụ thực | Đúng máy, RAM, macOS, model/quantization, context, latency và giới hạn |
| F2 | Local LLM hay Gemini API cho xử lý tài liệu cá nhân? | Cùng bộ dữ liệu thử, chất lượng, độ trễ và các giả định chi phí |
| F3 | Đọc tài liệu local bằng RAG: kiểm tra trước khi tăng context | Demo có nguồn, pipeline retrieval và những câu chưa trả lời được |
| F4 | OrbStack/Docker trên M1: phân ngân sách RAM cho web, DB và worker | Cấu hình máy thật, workload mẫu và bản ghi tài nguyên |

### G. Next.js và full-stack production — 4 bài kỹ thuật

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| G1 | Next.js trên Vercel, backend trên VPS: chia trách nhiệm và cấu hình URL | Sơ đồ mẫu, xác thực, CORS và kiểm tra các môi trường |
| G2 | WebSocket trên hạ tầng web: khi nào cần process realtime riêng? | Kiến trúc S2G, giới hạn nền tảng tại thời điểm viết, thử reconnect |
| G3 | Preview deploy đọc nhầm database production: tách cấu hình để kiểm tra | Repo mẫu và biến môi trường đã che giá trị, không chạm dữ liệu thật |
| G4 | Thêm blog Markdown SEO vào portfolio Next.js mà giữ nguyên trang chủ | Chính thay đổi blog hiện có, canonical, sitemap, draft 404 và kiểm tra CSS |

### H. Case study vận hành dự án — 4 bài kỹ thuật

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| H1 | S2G: timer không lệch khi điện thoại ngủ rồi kết nối lại | Mốc thời gian phía server, quyền sở hữu session và tình huống reconnect |
| H2 | Bot Discord và web cùng KPI: dùng chung định nghĩa, không chỉ chung DB | Đúng dự án Life of Study, snapshot nhất quán và đối chiếu kết quả |
| H3 | Autosave đề thi: request cũ trả về sau không được ghi đè chỉnh sửa mới | CogniAssess, ca tái hiện và regression test tương ứng |
| H4 | Giám sát webcam: phân biệt lỗi kỹ thuật và tín hiệu cần xem lại | Mở rộng bài proctoring hiện có; giới hạn model, policy và quyền xem bằng chứng |

### I. Học tập và đời sống dev — 8 bài góc nhìn

| Mã | Góc bài / cụm truy vấn ứng viên | Chất liệu cần chuẩn bị |
| --- | --- | --- |
| I1 | Dùng AI làm đồ án: chuẩn bị trả lời vì sao hệ thống hoạt động như vậy | Kinh nghiệm được tác giả xác nhận và một luồng mẫu |
| I2 | GitHub Student Developer Pack: chọn ưu đãi theo nhu cầu đồ án | Ưu đãi, điều kiện và thời hạn được kiểm tra khi viết |
| I3 | Góc làm việc MacBook Air M1: các thói quen giúp mình học và code | Máy/công cụ thực tế và trải nghiệm tác giả xác nhận; không tự thêm benchmark |
| I4 | Một tuần học AI từ lỗi trong dự án thay vì chỉ xem tutorial | Nhật ký thật hoặc phương pháp đề xuất được ghi rõ |
| I5 | Mang side project vào CV: chọn một quyết định kỹ thuật để kể | Hồ sơ hiện tại, ví dụ trước/sau đã được tác giả duyệt |
| I6 | Khi nào mình dừng giao việc cho agent để tự đọc source? | Một tình huống thật, cách nhận biết và cách kiểm tra lại |
| I7 | Chọn phạm vi đồ án: một luồng hoàn chỉnh hay quá nhiều tính năng? | Kế hoạch mẫu, tiêu chí demo và giới hạn nguồn lực |
| I8 | Ghi nhật ký sự cố ngắn: giữ bài học mà không biến thành tâm sự dài | Mở rộng bài ghi chép hiện có bằng mẫu và một ví dụ được xác nhận |

## Nhịp xuất bản đề xuất cho 10 bài tiếp theo

Đây là thứ tự biên tập để chọn và chuẩn bị, chưa phải lịch tự động hoặc cam kết ngày đăng:

1. A1 — AGENTS.md và Next.js.
2. C1 — Gemini nhập PDF; hoàn thiện bản nháp hiện có.
3. C2 — RAG kiểm tra trích dẫn.
4. B1 — MCP tool chỉ đọc, sau khi có demo.
5. I1 — Dùng AI làm đồ án và khả năng giải thích.
6. E1 — n8n trên ARM, sau khi có lab.
7. E2 — Cloudflare Tunnel và webhook, nối với lab n8n.
8. D1 — Fallback provider có tool history.
9. F1 — Ollama trên M1, sau khi đo trên máy thật.
10. I3 — Góc làm việc và thói quen trên M1, theo trải nghiệm tác giả.

Tỷ lệ của nhóm này: **8 bài kỹ thuật / 2 bài góc nhìn**. Các chủ đề mở rộng bài hiện có như D2 hoặc H4 nên cập nhật bài cũ khi cùng mục đích tìm kiếm, thay vì tạo nhiều bài cạnh tranh với chính nhau.

## Thứ giúp bài có lý do được đọc và chia sẻ

Mỗi bài kỹ thuật nên chuẩn bị một thứ người đọc dùng lại được: mẫu `AGENTS.md`, schema và tệp PDF mẫu, demo MCP chỉ đọc, workflow export đã xóa credential, bảng ghi benchmark hoặc checklist khôi phục. Ghi phiên bản và cách chạy; giữ một kết quả lỗi mẫu để người đọc biết cách kiểm tra.

Đường liên kết đề xuất:

- AGENTS.md / workflow → thay đổi blog Next.js → portfolio full-stack.
- Gemini PDF / RAG → case study CogniAssess → mã kỹ thuật chọn lọc.
- MCP / provider fallback / quota → Carevia Lab → bằng chứng đánh giá có phạm vi.
- Oracle / Docker / n8n / Tunnel → kiến trúc vận hành S2G → portfolio backend.

Sau khi bài lên tên miền thật, dùng Search Console để chọn bài cần cải thiện theo query, impression, click và trang đích. Phân biệt lượt đọc bài hướng dẫn với lượt người xem tiếp dự án/liên hệ. Hiện chưa có dữ liệu để dự báo số lượt truy cập hoặc khẳng định nhóm nào sẽ mang nhiều traffic nhất.
