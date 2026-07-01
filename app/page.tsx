import Hero from '@/components/Hero'
import { getPosts } from '@/lib/posts'
import Link from 'next/link'
import BlogList from '@/components/BlogList'
import FeaturesSection from '@/components/FeaturesSection'
import QuoteOfTheDay from '@/components/QuoteOfTheDay'
import FAQ from '@/components/FAQ'
import { FiArrowRight } from 'react-icons/fi'

export default function Home() {
  const posts = getPosts().slice(0, 3) // ✅ Gets only 3 posts

  return (
    <div className="min-h-screen relative">
      <div className="relative z-10">
        {/* Hero Section */}
        <Hero />

        {/* Quote of the Day */}
        <QuoteOfTheDay />

        {/* Features Section - Client Component with animations */}
        <FeaturesSection />

        {/* Latest Posts Section */}
        {posts.length > 0 && (
          <section className="py-16 md:py-20 border-t border-gray-200 dark:border-gray-700">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                    Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Posts</span>
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-2">
                    Fresh articles to help you grow as a developer
                  </p>
                </div>
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-gray-700 dark:text-gray-300 font-medium hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-700"
                >
                  View All Posts
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <BlogList posts={posts} />
            </div>
          </section>
        )}

        {/* FAQ Section */}
        <FAQ />
      </div>
    </div>
  )
}