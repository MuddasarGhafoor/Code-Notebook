export interface Post {
  slug: string
  title: string
  date: string
  category?: string
  author: string
  excerpt: string
  coverImage?: string
  readTime: string
  content: string
}

export interface NavLink {
  href: string
  label: string
}