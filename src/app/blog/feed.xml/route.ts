import { BLOG_TOPICS, BLOG_URL } from '@/data/blog';
import { getPublishedPosts } from '@/lib/blog';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
  return value.replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]!);
}

export function GET() {
  const items = getPublishedPosts().map(post => {
    const url = `${BLOG_URL}/blog/${post.slug}`;
    return `<item><title>${escapeXml(post.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeXml(post.description)}</description><pubDate>${new Date(`${post.publishedAt}T00:00:00+07:00`).toUTCString()}</pubDate><category>${escapeXml(BLOG_TOPICS[post.topic])}</category></item>`;
  }).join('');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>TungLeDev · Ghi chú kỹ thuật</title><link>${BLOG_URL}/blog</link><description>Hạ tầng tiết kiệm, dự án thật, AI workflow và đời sống dev.</description><language>vi-VN</language><atom:link href="${BLOG_URL}/blog/feed.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
