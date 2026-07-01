import { getPosts } from '@/lib/posts'
import BlogClient from './BlogClient'

export default function BlogPage() {
  const posts = getPosts()
  return <BlogClient posts={posts} />
}