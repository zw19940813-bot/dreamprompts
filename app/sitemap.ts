import type { MetadataRoute } from 'next'
import { getPosts } from '@/lib/sanity'
import { absoluteUrl } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  const staticPages = ['/', '/posts', '/about', '/editorial-policy', '/contact', '/tools/video-prompt-builder']
  return [
    ...staticPages.map((path) => ({ url: absoluteUrl(path) })),
    ...posts.map((post) => ({
      url: absoluteUrl('/posts/' + post.slug),
      lastModified: post.updatedAt || post.publishedAt,
    })),
  ]
}
