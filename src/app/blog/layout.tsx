import type { Metadata } from 'next';
import Link from 'next/link';
import { PROFILE } from '@/data/profile';
import styles from './blog.module.css';

export const metadata: Metadata = {
  alternates: { types: { 'application/rss+xml': '/blog/feed.xml' } },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell} lang="vi">
      <nav className={styles.breadcrumbNav} aria-label="Điều hướng blog">
        <Link href="/">← Portfolio</Link>
        <div><Link href="/blog">Ghi chú kỹ thuật</Link><a href="/blog/feed.xml">RSS ↗</a></div>
      </nav>
      {children}
      <footer className={styles.footer}>
        <div><Link href="/">Lê Thanh Tùng<span> / </span>TungLeDev</Link><p>Ghi lại cách xây, vận hành và học từ những sản phẩm thật.</p></div>
        <nav aria-label="Liên kết tác giả"><a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a><Link href="/#contact">Liên hệ</Link><a href="/blog/feed.xml">RSS</a></nav>
      </footer>
    </div>
  );
}
