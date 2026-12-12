import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Terminal, Coffee } from 'lucide-react';
import { BLOG_URL } from '@/data/blog';
import { getPublishedPosts, serializeJsonLd } from '@/lib/blog';
import BlogCatalog from './BlogCatalog';
import styles from './blog.module.css';

const title = 'Blog & Ghi chú kỹ thuật';
const description = 'Ghi chú tiếng Việt về hạ tầng tiết kiệm, case study CogniAssess và Carevia, AI workflow và chuyện học, làm nghề của một developer.';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/feed.xml' } },
  openGraph: {
    type: 'website', locale: 'vi_VN', url: '/blog', title,
    description, siteName: 'TungLeDev · Ghi chú kỹ thuật',
    images: [{ url: '/logo.png', alt: 'TungLeDev · Blog & Ghi chú kỹ thuật' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/logo.png'] },
};

export default function BlogPage() {
  const posts = getPublishedPosts();
  const engineering = posts.filter(post => post.category === 'engineering');
  const devLife = posts.filter(post => post.category === 'dev-life');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
        '@context': 'https://schema.org', '@type': 'Blog',
        '@id': `${BLOG_URL}/blog#blog`, url: `${BLOG_URL}/blog`,
        name: title, description, inLanguage: 'vi-VN',
        author: { '@type': 'Person', '@id': `${BLOG_URL}/#person`, name: 'Lê Thanh Tùng', url: BLOG_URL },
        blogPost: posts.map(post => ({ '@type': 'BlogPosting', headline: post.title, url: `${BLOG_URL}/blog/${post.slug}`, datePublished: `${post.publishedAt}T00:00:00+07:00` })),
      }) }} />
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><Terminal size={16} aria-hidden="true" /> Blog / Engineering notes</p>
          <h1>Xây sản phẩm thật.<br /><span>Ghi lại điều học được.</span></h1>
          <p className={styles.intro}>Từ một VPS ARM đến ứng dụng AI: ghi chép về cách triển khai, những lựa chọn kỹ thuật và bài học khi đưa sản phẩm vào sử dụng.</p>
          <nav className={styles.jumpLinks} aria-label="Nhóm bài viết"><a href="#cong-nghe"><Terminal size={16} aria-hidden="true" />Công nghệ thực chiến <span>{engineering.length}</span></a><a href="#doi-song"><Coffee size={16} aria-hidden="true" />Đời sống dev <span>{devLife.length}</span></a></nav>
        </div>
        <aside className={styles.editorialNote} aria-label="Định hướng nội dung">
          <BookOpen size={23} strokeWidth={1.5} aria-hidden="true" />
          <p className={styles.eyebrow}>Một cuốn sổ kỹ thuật mở</p>
          <h2>Hiểu cách làm.<br />Hiểu cả đánh đổi.</h2>
          <p>Hạ tầng vừa túi tiền, AI có kiểm soát và những quyết định phía sau dự án.</p>
          <div className={styles.noteRule}><span>80% công nghệ</span><span>20% góc nhìn</span></div>
          <p className={styles.noteCaption}>Định hướng biên tập: chuyện học và làm nghề luôn đi cùng chuyên môn.</p>
        </aside>
      </header>

      <BlogCatalog posts={posts} />

      <aside className={styles.portfolioCta}><div><p className={styles.eyebrow}>Từ ghi chú đến sản phẩm</p><h2>Muốn xem mình đã xây những gì?</h2><p>CogniAssess, S2G / Sun Study và Carevia — dự án, vai trò và bằng chứng kỹ thuật trong portfolio.</p></div><Link href="/#projects">Xem dự án <ArrowUpRight size={18} aria-hidden="true" /></Link></aside>
    </>
  );
}
