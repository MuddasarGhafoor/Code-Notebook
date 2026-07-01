'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { FiBookOpen } from 'react-icons/fi'

export default function ReadingProgress() {
  const [readingProgress, setReadingProgress] = useState(0)
  const pathname = usePathname()

  // Only show on blog post pages (/blog/[slug])
  const isBlogPost = pathname?.startsWith('/blog/') && pathname !== '/blog'

  useEffect(() => {
    if (!isBlogPost) return

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalHeight) * 100
      setReadingProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isBlogPost])

  // Don't render if not on a blog post page
  if (!isBlogPost) return null

  return (
    <motion.div
      className="fixed right-6 top-1/4 -translate-y-1/4 flex flex-col items-center gap-3 hidden md:flex z-40"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      {/* Percentage Display - Above the line */}
      <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">
        {Math.round(readingProgress)}%
      </div>

      {/* Track Line - Increased height */}
      <div className="relative w-1 h-96 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        {/* Progress Fill - From bottom */}
        <motion.div
          className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 via-purple-600 to-pink-600 rounded-full"
          style={{
            height: `${readingProgress}%`,
            transition: 'height 0.1s ease-out'
          }}
        />
      </div>
    </motion.div>
  )
}