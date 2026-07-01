'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'
import Link from 'next/link'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'What is Code Notebook about?',
    answer: 'Code Notebook is a blog dedicated to helping developers write better code, learn new technologies, and grow their careers. We cover topics like web development, JavaScript, TypeScript, React, Next.js, and best practices.'
  },
  {
    question: 'Who is this blog for?',
    answer: 'This blog is for developers of all levels - from beginners just starting out to experienced professionals looking to stay updated with the latest technologies and best practices in web development.'
  },
  {
    question: 'How often do you publish new content?',
    answer: 'We aim to publish new articles regularly.'
  },
  {
    question: 'Can I contribute to Code Notebook?',
    answer: 'Currently, we are focused on our own content, but we appreciate feedback and suggestions. Feel free to reach out through the contact page with your ideas or questions.'
  },
  {
    question: 'Is the content free?',
    answer: 'Yes! All content on Code Notebook is completely free. We believe in sharing knowledge and helping the developer community grow together.'
  }
]

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="py-16 md:py-20 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Questions</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Everything you need to know about Code Notebook
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left group"
                >
                  <span className="text-base md:text-lg font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors pr-4">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition"
                  >
                    {isOpen ? (
                      <FiChevronUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <FiChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    )}
                  </motion.span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 pt-1">
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Still have questions?{' '}
            <Link href="/about" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              Get in touch
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  )
}