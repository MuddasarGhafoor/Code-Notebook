'use client'

import { FiShare2, FiCalendar, FiClock, FiUser } from 'react-icons/fi'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'

interface PostContentProps {
    title: string
    date: string
    readTime: string
    author?: string
    category?: string
    content: string
    slug: string
}

export default function PostContent({
    title,
    date,
    readTime,
    author,
    category,
    content,
    slug
}: PostContentProps) {
    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: title,
                text: `Check out this article: ${title}`,
                url: window.location.href,
            })
        } else {
            navigator.clipboard.writeText(window.location.href)
            alert('Link copied to clipboard!')
        }
    }

    return (
        <>
            {/* Header */}
            <header className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                    {title}
                </h1>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1.5">
                        <FiCalendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        {new Date(date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                    <span className="flex items-center gap-1.5">
                        <FiClock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        {readTime}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                    <span className="flex items-center gap-1.5">
                        <FiUser className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        {author || 'Anonymous'}
                    </span>
                </div>
            </header>

            {/* Article Body - ReactMarkdown */}
            <div className="prose prose-lg dark:prose-invert max-w-none
        prose-headings:text-gray-900 dark:prose-headings:text-white
        prose-headings:font-bold prose-headings:mt-8 prose-headings:mb-4
        prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
        prose-p:text-gray-700 dark:prose-p:text-gray-300
        prose-p:leading-relaxed prose-p:mb-4
        prose-a:text-blue-600 dark:prose-a:text-blue-400
        prose-a:no-underline hover:prose-a:underline
        prose-strong:text-gray-900 dark:prose-strong:text-white
        prose-code:text-gray-800 dark:prose-code:text-gray-200
        prose-code:bg-gray-100 dark:prose-code:bg-gray-800
        prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
        prose-pre:bg-gray-100 dark:prose-pre:bg-gray-800
        prose-pre:rounded-xl prose-pre:p-6
        prose-pre:border prose-pre:border-gray-200 dark:prose-pre:border-gray-700
        prose-ul:text-gray-700 dark:prose-ul:text-gray-300
        prose-li:marker:text-blue-600 dark:prose-li:marker:text-blue-400
        prose-blockquote:border-l-4 prose-blockquote:border-blue-600
        prose-blockquote:bg-blue-50/50 dark:prose-blockquote:bg-blue-900/10
        prose-blockquote:py-2 prose-blockquote:px-6
        prose-blockquote:rounded-r-xl
        prose-img:rounded-xl prose-img:shadow-lg
        prose-table:border prose-table:border-gray-200 dark:prose-table:border-gray-700
        prose-th:bg-gray-50 dark:prose-th:bg-gray-800
        prose-th:p-3 prose-td:p-3
      ">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw]}
                    components={{
                        img({ src, alt, ...props }) {
                            return (
                                <img
                                    src={src}
                                    alt={alt}
                                    className="rounded-xl shadow-lg w-full h-auto"
                                    {...props}
                                />
                            )
                        },
                        blockquote({ children, ...props }) {
                            return (
                                <blockquote className="border-l-4 border-blue-600 bg-blue-50/50 dark:bg-blue-900/10 py-2 px-6 rounded-r-xl my-4" {...props}>
                                    {children}
                                </blockquote>
                            )
                        },
                        a({ href, children, ...props }) {
                            return (
                                <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline" {...props}>
                                    {children}
                                </a>
                            )
                        }
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
            
            {/* Author Section with Share Button */}
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                            {author?.charAt(0) || 'A'}
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                                {author || 'Anonymous'}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Writer & Developer
                            </p>
                        </div>
                    </div>

                    {/* Share Button - Full width on mobile */}
                    <button
                        onClick={handleShare}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                    >
                        <FiShare2 className="w-4 h-4" />
                        Share Article
                    </button>
                </div>
            </div>
        </>
    )
}