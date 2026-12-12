import { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tungledev.id.vn';
  const posts = getPublishedPosts();
  const latestUpdate = posts.map(post => post.updatedAt).sort().at(-1);
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      ...(latestUpdate ? { lastModified: latestUpdate } : {}),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...posts.map(post => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
