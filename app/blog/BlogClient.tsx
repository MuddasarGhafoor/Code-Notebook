'use client'

import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import type { Post } from '@/types'
import { 
  FiSearch, 
  FiClock, 
  FiCalendar,
  FiArrowRight,
  FiTag,
  FiEye,
  FiUser
} from 'react-icons/fi'

interface BlogClientProps {
  posts: Post[]
}

export default function BlogClient({ posts: allPosts }: BlogClientProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  // Get unique categories from posts
  const categories = useMemo(() => {
    const cats = new Set<string>()
    allPosts.forEach(post => {
      if (post.category) cats.add(post.category)
    })
    return ['All', ...Array.from(cats)]
  }, [allPosts])

  // Filter posts based on search and category
  const filteredPosts = useMemo(() => {
    return allPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [allPosts, searchTerm, selectedCategory])

  // Reset visible count when filters change
  useEffect(() => {
    setVisibleCount(5)
  }, [searchTerm, selectedCategory])

  // Get current visible posts
  const visiblePosts = filteredPosts.slice(0, visibleCount)
  const hasMore = visibleCount < filteredPosts.length

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!loadMoreRef.current || !hasMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          setIsLoading(true)
          // Simulate loading delay for smooth UX
          setTimeout(() => {
            setVisibleCount(prev => Math.min(prev + 5, filteredPosts.length))
            setIsLoading(false)
          }, 500)
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '100px'
      }
    )

    observer.observe(loadMoreRef.current)
    return () => observer.disconnect()
  }, [hasMore, isLoading, filteredPosts.length])

  return (
    <div className="min-h-screen py-8 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block relative">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                Stories & Insights
              </span>
            </h1>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full"></div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-4">
            Explore articles about web development, programming, and technology
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
              }}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category
              return (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedCategory(category)
                  }}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-all
                    ${isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/25'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }
                  `}
                >
                  {category}
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Posts - List View with Blue Numbers */}
        <div className="space-y-6">
          {visiblePosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: Math.min(index * 0.05, 0.3),
                duration: 0.5,
                type: "spring",
                stiffness: 100
              }}
              className="group"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
                  <div className="flex flex-col md:flex-row">
                    {/* Image with Glass Effect Overlay */}
                    <div className="relative h-56 md:h-auto md:w-72 md:min-w-72 overflow-hidden">
                      <Image
                        src={post.coverImage || '/images/default-cover.jpg'}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent"></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                      
                      {/* Category Badge - Glass Effect */}
                      {post.category && (
                        <span className="absolute top-3 left-3 px-3 py-1.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 shadow-lg flex items-center gap-1.5 border-l-2 border-purple-600">
                          <FiTag className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                          {post.category}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-center relative">
                      {/* Blue Decorative Number */}
                      <span className="absolute top-3 right-4 text-7xl font-bold text-blue-600/10 dark:text-blue-400/10 select-none leading-none">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {/* Metadata - Date and Read Time */}
                      <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mb-2 flex-wrap">
                        <span className="flex items-center gap-1.5">
                          <FiCalendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          {new Date(post.date).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                        <span className="flex items-center gap-1.5">
                          <FiClock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          {post.readTime}
                        </span>
                      </div>

                      {/* Title with reduced width for number visibility */}
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition line-clamp-2 pr-16 md:pr-20">
                        {post.title}
                      </h3>
                      
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>

                      {/* Author Section - Using actual author from MDX */}
                      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                            {post.author?.charAt(0) || 'A'}
                          </div>
                          <div className="text-xs">
                            <p className="font-medium text-gray-700 dark:text-gray-300">{post.author || 'Anonymous'}</p>
                            <p className="text-gray-400 dark:text-gray-500">Writer</p>
                          </div>
                        </div>
                        <motion.span 
                          whileHover={{ x: 5 }}
                          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:gap-2 transition-all"
                        >
                          Read Full Article
                          <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Load More Trigger - Infinite Scroll */}
        {filteredPosts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              No posts found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {searchTerm ? `No posts matching "${searchTerm}"` : 'No posts in this category yet'}
            </p>
          </motion.div>
        ) : (
          <div ref={loadMoreRef} className="py-8 text-center">
            {hasMore ? (
              <div className="flex items-center justify-center gap-4">
                <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-gray-500 dark:text-gray-400">Loading more articles...</span>
              </div>
            ) : (
              <p className="text-sm text-gray-400 dark:text-gray-500">
                You've reached the end! 🎉
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}