import { getPost, getPosts } from '@/lib/posts'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { FiArrowLeft, FiTag } from 'react-icons/fi'
import PostContent from './PostContent'

interface PostPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const posts = getPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = getPost(params.slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : [],
    },
  }
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPost(params.slug)
  
  if (!post) {
    notFound()
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-8 md:py-20">
      {/* Back Button */}
      <div className="mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition group"
        >
          <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>
      </div>

      {/* Article Container */}
      <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-xl">
        {/* Cover Image */}
        {post.coverImage && (
          <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            {/* Category Badge on Image */}
            {post.category && (
              <span className="absolute bottom-4 left-4 px-4 py-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-lg flex items-center gap-2">
                <FiTag className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                {post.category}
              </span>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-6 md:p-10">
          <PostContent
            title={post.title}
            date={post.date}
            readTime={post.readTime}
            author={post.author}
            category={post.category}
            content={post.content}
            slug={post.slug}
          />

          {/* Back to Blog Button - Bottom */}
          <div className="mt-8 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 hover:scale-105"
            >
              <FiArrowLeft className="w-4 h-4" />
              Back to All Articles
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}