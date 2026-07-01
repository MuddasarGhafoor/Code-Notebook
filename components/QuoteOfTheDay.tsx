'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiRefreshCw, FiMessageSquare  } from 'react-icons/fi'

interface Quote {
  text: string
  author: string
}

const quotes: Quote[] = [
  {
    text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler"
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson"
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson"
  },
  {
    text: "The best way to predict the future is to implement it.",
    author: "Alan Kay"
  },
  {
    text: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds"
  },
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House"
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck"
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman"
  },
  {
    text: "The only way to go fast, is to go well.",
    author: "Robert C. Martin"
  },
  {
    text: "Learning to write programs stretches your mind, and helps you think better.",
    author: "Bill Gates"
  }
]

export default function QuoteOfTheDay() {
  const [quote, setQuote] = useState<Quote>(quotes[0])
  const [isLoading, setIsLoading] = useState(false)

  const getRandomQuote = () => {
    setIsLoading(true)
    const randomIndex = Math.floor(Math.random() * quotes.length)
    setTimeout(() => {
      setQuote(quotes[randomIndex])
      setIsLoading(false)
    }, 400)
  }

  useEffect(() => {
    // Set a random quote on mount
    const randomIndex = Math.floor(Math.random() * quotes.length)
    setQuote(quotes[randomIndex])
  }, [])

  return (
    <section className="py-16 md:py-20 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 dark:from-blue-600/5 dark:via-purple-600/5 dark:to-pink-600/5 p-8 md:p-12 border border-gray-200 dark:border-gray-700"
        >
          {/* Decorative Elements */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <motion.div
                  initial={{ rotate: -10, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center"
                >
                  <FiMessageSquare  className="w-5 h-5 text-white" />
                </motion.div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Quote of the Day
                </h2>
              </div>

              {/* Refresh Button */}
              <motion.button
                onClick={getRandomQuote}
                whileHover={{ rotate: 180, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                disabled={isLoading}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition text-gray-600 dark:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Get new quote"
              >
                <FiRefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </motion.button>
            </div>

            {/* Quote Content */}
            <motion.div
              key={quote.text}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <p className="text-2xl md:text-3xl font-light text-gray-800 dark:text-gray-200 leading-relaxed italic mb-4">
                &ldquo;{quote.text}&rdquo;
              </p>
              <p className="text-base font-medium text-gray-600 dark:text-gray-400">
                — {quote.author}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}