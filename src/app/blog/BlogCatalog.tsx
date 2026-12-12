'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Coffee, Search, X } from 'lucide-react';
import type { BlogPostMeta } from '@/data/blog';
import { BLOG_KINDS, BLOG_TOPICS } from '@/data/blog-taxonomy';
import styles from './blog.module.css';

function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
}

function PostCard({ post, featured }: { post: BlogPostMeta; featured?: boolean }) {
  const [year, month, day] = post.publishedAt.split('-');
  return (
    <article className={featured ? styles.featuredCard : styles.card}>
      <div className={styles.postMeta}>
        <span className={styles.topic}>{BLOG_TOPICS[post.topic]}</span>
        <time dateTime={post.publishedAt}>{day}/{month}/{year}</time>
      </div>
      <h3><Link href={`/blog/${post.slug}`}>{post.title}<ArrowUpRight size={22} aria-hidden="true" /></Link></h3>
      <p>{post.description}</p>
      <p className={styles.kindLabel}>{BLOG_KINDS[post.kind ?? (post.category === 'dev-life' ? 'perspective' : 'guide')]}</p>
      <div className={styles.cardBottom}>
        <ul className={styles.tags} aria-label="Chủ đề bài viết">{post.tags.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}</ul>
        <Link href={`/blog/${post.slug}`} className={styles.readLink} aria-label={`Đọc bài: ${post.title}`}>Đọc bài <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}

export default function BlogCatalog({ posts }: { posts: BlogPostMeta[] }) {
  const searchId = useId();
  const topicId = useId();
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');
  const terms = normalize(query).match(/[a-z0-9]+/g) ?? [];
  const filtered = posts.filter(post => {
    if (topic !== 'all' && post.topic !== topic) return false;
    const words = normalize([post.title, post.description, BLOG_TOPICS[post.topic], ...post.tags].join(' ')).match(/[a-z0-9]+/g) ?? [];
    return terms.every(term => words.some(word => term.length <= 2 ? word === term : word.startsWith(term)));
  });
  const engineering = filtered.filter(post => post.category === 'engineering');
  const devLife = filtered.filter(post => post.category === 'dev-life');
  const availableTopics = Object.entries(BLOG_TOPICS).filter(([key]) => posts.some(post => post.topic === key));
  const hasFilter = Boolean(query.trim() || topic !== 'all');

  return (
    <>
      <div className={styles.catalogTools} role="search" aria-label="Tìm bài viết">
        <div className={styles.searchField}>
          <label htmlFor={searchId}>Tìm trong ghi chú</label>
          <div><Search size={18} aria-hidden="true" /><input id={searchId} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Ví dụ: Gemini, Oracle, MCP, đồ án…" autoComplete="off" /></div>
        </div>
        <div className={styles.topicField}>
          <label htmlFor={topicId}>Chủ đề</label>
          <select id={topicId} value={topic} onChange={event => setTopic(event.target.value)}><option value="all">Tất cả chủ đề</option>{availableTopics.map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
        </div>
        <div className={styles.resultCount}><p role="status" aria-live="polite">{filtered.length} / {posts.length} bài viết</p>{hasFilter && <button type="button" onClick={() => { setQuery(''); setTopic('all'); }}><X size={14} aria-hidden="true" />Xóa bộ lọc</button>}</div>
      </div>

      <section id="cong-nghe" className={styles.section} aria-labelledby="engineering-heading">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>01 / Engineering</p><h2 id="engineering-heading">Công nghệ thực chiến <span className={styles.sectionCount}>{engineering.length}</span></h2></div><p>Hạ tầng · Dự án thật · AI & Workflow</p></div>
        <div className={styles.postGrid}>{engineering.map((post, index) => <PostCard key={post.slug} post={post} featured={index === 0 && !hasFilter} />)}</div>
        {engineering.length === 0 && <p className={styles.emptyState}>Không có bài kỹ thuật khớp bộ lọc. Thử từ khóa ngắn hơn hoặc chọn tất cả chủ đề.</p>}
      </section>

      <section id="doi-song" className={`${styles.section} ${styles.lifeSection}`} aria-labelledby="life-heading">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>02 / Beyond the code</p><h2 id="life-heading">Đời sống dev <span className={styles.sectionCount}>{devLife.length}</span></h2></div><p>Học tập, đồ án và những thói quen làm nghề.</p></div>
        <div className={styles.lifeGrid}><div className={styles.lifeIntro}><Coffee size={26} strokeWidth={1.5} aria-hidden="true" /><h3>Một chút chuyện<br /> phía sau bàn phím.</h3><p>Góc nhìn ngắn về việc học và làm sản phẩm. Đủ gần gũi để chia sẻ, đủ cụ thể để mang theo.</p></div><div className={styles.lifePosts}>{devLife.map(post => <PostCard key={post.slug} post={post} />)}{devLife.length === 0 && <p className={styles.emptyState}>Không có bài đời sống dev khớp bộ lọc.</p>}</div></div>
      </section>
    </>
  );
}
