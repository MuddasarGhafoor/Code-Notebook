import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Post } from '@/types'

const postsDirectory = path.join(process.cwd(), 'content/posts')

export function getPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const files = fs.readdirSync(postsDirectory)
  
  const posts = files
    .filter((filename) => filename.endsWith('.mdx'))
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, '')
      const fullPath = path.join(postsDirectory, filename)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)
      
      return {
        slug,
        title: data.title || 'Untitled',
        date: data.date || new Date().toISOString(),
        excerpt: data.excerpt || '',
        coverImage: data.coverImage || '',
        readTime: data.readTime || '3 min read',
        category: data.category || 'Uncategorized',
        author: data.author || 'Anonymous',
        content,
      } as Post
    })
  
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPost(slug: string): Post | undefined {
  const posts = getPosts()
  return posts.find((post) => post.slug === slug)
}