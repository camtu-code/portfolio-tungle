import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';
import { BLOG_POSTS, type BlogPostMeta } from '@/data/blog';

export interface BlogPost extends BlogPostMeta {
  content: string;
  readingMinutes: number;
}

// Validate the registry at build time, including drafts, so duplicate URLs cannot hide.
const slugs = new Set<string>();
for (const post of BLOG_POSTS) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) || slugs.has(post.slug)) {
    throw new Error(`Invalid or duplicate blog slug: ${post.slug}`);
  }
  for (const date of [post.publishedAt, post.updatedAt]) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toISOString().slice(0, 10) !== date) {
      throw new Error(`Invalid blog date for ${post.slug}: ${date}`);
    }
  }
  if (post.updatedAt < post.publishedAt) {
    throw new Error(`Blog update predates publication: ${post.slug}`);
  }
  slugs.add(post.slug);
}

export function getPublishedPosts(): BlogPostMeta[] {
  return BLOG_POSTS.filter(post => post.status === 'PUBLISHED')
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export const getPost = cache(async (slug: string): Promise<BlogPost | undefined> => {
  // Only registry entries can reach the filesystem; draft and unknown URLs return 404.
  const post = getPublishedPosts().find(post => post.slug === slug);
  if (!post) return undefined;

  const content = await readFile(path.join(process.cwd(), 'content', 'blog', `${post.slug}.md`), 'utf8');
  return {
    ...post,
    content,
    readingMinutes: Math.max(1, Math.ceil(content.split(/\s+/).length / 250)),
  };
});

export function formatBlogDate(date: string): string {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(`${date}T00:00:00+07:00`));
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
