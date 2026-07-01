'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaHeart, FaArrowUp } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
  ]

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6,
        type: "spring",
        stiffness: 100,
        damping: 20
      }}
      className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-auto relative"
    >
      {/* Animated Gradient Line at Top */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        style={{ transformOrigin: 'left' }}
      />

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="py-10 md:py-14">
          {/* Main Footer Content */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Logo & Tagline */}
            <motion.div 
              className="text-center md:text-left"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Link 
                href="/" 
                className="group relative text-2xl font-bold inline-block"
              >
                <span className="text-gray-900 dark:text-white">Code</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                  Notebook
                </span>
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                />
              </Link>
              <motion.p 
                className="text-sm text-gray-500 dark:text-gray-400 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Thoughts on coding & technology
              </motion.p>
            </motion.div>

            {/* Quick Links */}
            <motion.div 
              className="flex items-center gap-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: 0.3,
                duration: 0.4
              }}
            >
              {quickLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className="relative text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm font-medium group"
                  >
                    {link.label}
                    <motion.span
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                      className="absolute -bottom-1 left-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full"
                    />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div 
            className="my-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>
          </motion.div>

          {/* Bottom Section */}
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {/* Copyright */}
            <motion.p 
              className="text-gray-500 dark:text-gray-400 flex items-center gap-1.5"
              whileHover={{ scale: 1.02 }}
            >
              © {currentYear} Code Notebook. Made with
              <motion.span
                animate={{ 
                  scale: [1, 1.3, 1],
                }}
                transition={{ 
                  repeat: Infinity,
                  duration: 1.5,
                  repeatDelay: 1
                }}
                className="text-red-500 inline-block"
              >
                <FaHeart className="w-3.5 h-3.5" />
              </motion.span>
            </motion.p>

            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ 
                scale: 1.05,
                y: -3,
                transition: { type: "spring", stiffness: 400 }
              }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-gray-700 dark:text-gray-300 hover:from-blue-100 hover:to-purple-100 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <span className="text-sm font-medium">Back to Top</span>
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{ 
                  repeat: Infinity,
                  duration: 1.5,
                  repeatDelay: 0.5
                }}
                className="inline-block"
              >
                <FaArrowUp className="w-3.5 h-3.5 group-hover:translate-y-[-2px] transition-transform" />
              </motion.span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  )
}