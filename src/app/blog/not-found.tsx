import Link from 'next/link';
import styles from './blog.module.css';

export default function BlogNotFound() {
  return <div className={styles.notFound} lang="vi"><p className={styles.eyebrow}>404 / Ghi chú chưa có</p><h1>Không tìm thấy bài viết.</h1><p>Bài viết có thể chưa được xuất bản hoặc đường dẫn đã thay đổi.</p><Link href="/blog">← Về trang ghi chú kỹ thuật</Link></div>;
}
