import { BLOG_TOPICS, BLOG_KINDS } from './blog-taxonomy';
import { EXPANDED_BLOG_POSTS } from './blog-expanded';

export { BLOG_TOPICS } from './blog-taxonomy';
export const BLOG_URL = 'https://tungledev.id.vn';

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  category: 'engineering' | 'dev-life';
  topic: keyof typeof BLOG_TOPICS;
  tags: string[];
  status: 'DRAFT' | 'PUBLISHED';
  kind?: keyof typeof BLOG_KINDS;
  seriesId?: string;
}

// The public blog is file based. Publishing here never writes to the portfolio database.
// Keep roughly four engineering articles for each dev-life article.
export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: 'oracle-cloud-free-tier-viet-nam',
    title: 'Cách đăng ký Oracle Cloud Free Tier tại Việt Nam: từng bước và mẹo xử lý lỗi',
    description: 'Hướng dẫn đăng ký Oracle Cloud Free Tier, xác minh email và thẻ, chọn home region, xử lý lỗi tài khoản và tạo VPS ARM đầu tiên đúng hạn mức.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-12',
    category: 'engineering',
    topic: 'infrastructure',
    tags: ['Oracle Cloud', 'ARM', 'Chi phí hạ tầng'],
    status: 'PUBLISHED',
  },
  {
    slug: 'docker-vps-arm-toi-uu-tai-nguyen',
    title: 'Chạy Docker trên VPS ARM: kiểm tra image, giới hạn RAM và xoay vòng log',
    description: 'Một cấu hình Docker Compose khởi đầu cho VPS ARM: tránh sai kiến trúc image, đặt giới hạn tài nguyên và kiểm tra log trước khi ổ đĩa đầy.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-12',
    category: 'engineering',
    topic: 'infrastructure',
    tags: ['Docker', 'ARM64', 'DevOps'],
    status: 'PUBLISHED',
  },
  {
    slug: 'cogniassess-tensorflowjs-proctoring-server',
    title: 'CogniAssess: từ TensorFlow.js trên trình duyệt đến giám sát thi phía server',
    description: 'Case study về việc chuyển phân tích webcam sang Python/OpenCV, tách tín hiệu kỹ thuật khỏi vi phạm và giữ vai trò đánh giá của giáo viên.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-12',
    category: 'engineering',
    topic: 'projects',
    tags: ['CogniAssess', 'TensorFlow.js', 'OpenCV', 'Next.js'],
    status: 'PUBLISHED',
  },
  {
    slug: 'kiem-soat-chi-phi-api-ai-carevia',
    title: 'Kiểm soát chi phí API AI: bài học về timeout, retry và quota từ Carevia',
    description: 'Vì sao giới hạn request chưa phải trần chi phí, fallback cần kiểm tra lịch sử tool call và telemetry phải ghi rõ phạm vi đo.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-12',
    category: 'engineering',
    topic: 'workflow',
    tags: ['Carevia', 'LLM', 'API', 'Observability'],
    status: 'PUBLISHED',
  },
  {
    slug: 'ghi-chep-do-an-sinh-vien-it',
    title: 'Làm đồ án IT: ghi lại quyết định trước khi quên vì sao mình viết đoạn code này',
    description: 'Một cách ghi chú ngắn để chuẩn bị demo, giải thích lựa chọn kỹ thuật và biến quá trình làm đồ án thành chất liệu cho portfolio.',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-12',
    category: 'dev-life',
    topic: 'student',
    tags: ['Đồ án', 'Sinh viên IT', 'Ghi chép'],
    status: 'PUBLISHED',
  },
  ...EXPANDED_BLOG_POSTS,
];
