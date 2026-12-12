import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BLOG_TOPICS, BLOG_URL } from '@/data/blog';
import { BLOG_KINDS } from '@/data/blog-taxonomy';
import { formatBlogDate, getPost, getPublishedPosts, serializeJsonLd } from '@/lib/blog';
import styles from '../blog.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts().map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}`, types: { 'application/rss+xml': '/blog/feed.xml' } },
    openGraph: {
      type: 'article', locale: 'vi_VN', url: `/blog/${post.slug}`,
      title: post.title, description: post.description, siteName: 'TungLeDev · Ghi chú kỹ thuật',
      publishedTime: `${post.publishedAt}T00:00:00+07:00`,
      modifiedTime: `${post.updatedAt}T00:00:00+07:00`,
      authors: [BLOG_URL], tags: post.tags,
      images: [{ url: '/logo.png', alt: 'TungLeDev · Ghi chú kỹ thuật' }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: ['/logo.png'] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const related = getPublishedPosts().filter(item => item.slug !== post.slug && item.category === post.category)
    .sort((a, b) => Number(b.topic === post.topic) - Number(a.topic === post.topic)).slice(0, 2);
  const url = `${BLOG_URL}/blog/${post.slug}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
        '@context': 'https://schema.org', '@graph': [
          {
            '@type': 'BlogPosting', '@id': `${url}#article`, url,
            headline: post.title, description: post.description, inLanguage: 'vi-VN',
            datePublished: `${post.publishedAt}T00:00:00+07:00`,
            dateModified: `${post.updatedAt}T00:00:00+07:00`,
            image: `${BLOG_URL}/logo.png`, mainEntityOfPage: { '@type': 'WebPage', '@id': url },
            author: { '@type': 'Person', '@id': `${BLOG_URL}/#person`, name: 'Lê Thanh Tùng', url: BLOG_URL },
            publisher: { '@type': 'Person', '@id': `${BLOG_URL}/#person`, name: 'Lê Thanh Tùng', url: BLOG_URL },
            isPartOf: { '@id': `${BLOG_URL}/blog#blog` },
            articleSection: BLOG_TOPICS[post.topic], keywords: post.tags.join(', '),
          },
          {
            '@type': 'BreadcrumbList', itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Portfolio', item: BLOG_URL },
              { '@type': 'ListItem', position: 2, name: 'Ghi chú kỹ thuật', item: `${BLOG_URL}/blog` },
              { '@type': 'ListItem', position: 3, name: post.title, item: url },
            ],
          },
        ],
      }) }} />
      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <Link href={`/blog#${post.category === 'engineering' ? 'cong-nghe' : 'doi-song'}`} className={styles.eyebrow}>{post.category === 'engineering' ? 'Công nghệ thực chiến' : 'Đời sống dev'} / {BLOG_TOPICS[post.topic]}</Link>
          <h1>{post.title}</h1>
          <p className={styles.articleLead}>{post.description}</p>
          <div className={styles.byline}><Link href="/">Lê Thanh Tùng</Link><span aria-hidden="true">·</span><time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time><span aria-hidden="true">·</span><span>{post.readingMinutes} phút đọc</span><span aria-hidden="true">·</span><span>{BLOG_KINDS[post.kind ?? (post.category === 'dev-life' ? 'perspective' : 'guide')]}</span></div>
          {post.updatedAt !== post.publishedAt && <p className={styles.updated}>Cập nhật: <time dateTime={post.updatedAt}>{formatBlogDate(post.updatedAt)}</time></p>}
          <ul className={styles.tags} aria-label="Chủ đề bài viết">{post.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        </header>
        <div className={styles.prose}>
          <Markdown remarkPlugins={[remarkGfm]} skipHtml components={{
            // Keep one page heading; Markdown authors start sections at level two.
            h1: ({ children }) => <h2>{children}</h2>,
            table: ({ children }) => <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Bảng thông tin, cuộn ngang để xem"><table>{children}</table></div>,
          }}>{post.content}</Markdown>
        </div>
        <aside className={styles.authorCard}><div className={styles.authorMark} aria-hidden="true">tl.</div><div><p>Viết bởi <Link href="/">Lê Thanh Tùng</Link></p><p>Applied AI & Full-stack. Ghi lại bài toán, cách xử lý và giới hạn của từng quyết định kỹ thuật.</p><Link href="/#projects">Xem dự án trong portfolio →</Link></div></aside>
      </article>
      {related.length > 0 && <section className={styles.related} aria-labelledby="related-heading"><p className={styles.eyebrow}>Tiếp tục đọc</p><h2 id="related-heading">Cùng mạch ghi chú</h2><div>{related.map(item => <Link key={item.slug} href={`/blog/${item.slug}`}><span>{BLOG_TOPICS[item.topic]}</span><h3>{item.title}</h3><p>Đọc bài →</p></Link>)}</div></section>}
      <Link href="/blog" className={styles.backLink}>← Tất cả bài viết</Link>
    </>
  );
}
