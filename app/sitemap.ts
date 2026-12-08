import type { MetadataRoute } from 'next'
import { getPosts } from '@/lib/posts'
import { siteUrl } from '@/lib/site-url'

/** The main pages plus every post in content/posts. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ['', '/blog', '/about'].map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))

  const posts: MetadataRoute.Sitemap = getPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...pages, ...posts]
}
