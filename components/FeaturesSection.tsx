'use client'

import { motion } from 'framer-motion'
import { FiEdit, FiCode, FiBookOpen, FiTrendingUp } from 'react-icons/fi'

const features = [
{
  icon: FiEdit,
  title: 'Expert Blog Posts',
  description: 'Deep-dive articles written by experienced developers covering real-world challenges and solutions',
  color: 'from-blue-500 to-cyan-500'
},
{
  icon: FiCode,
  title: 'Practical Code Examples',
  description: 'Learn with working code snippets, projects, and real implementations you can use immediately',
  color: 'from-purple-500 to-pink-500'
},
{
  icon: FiBookOpen,
  title: 'Developer Guides',
  description: 'Comprehensive tutorials from beginner to advanced, designed to level up your skills',
  color: 'from-emerald-500 to-teal-500'
},
{
  icon: FiTrendingUp,
  title: 'Latest Tech Trends',
  description: 'Stay updated with modern tools, frameworks, and best practices in web development',
  color: 'from-amber-500 to-orange-500'
}
]

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-20 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              What <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Code Notebook</span> Offers
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
              Everything you need to level up your development skills and stay ahead in your career
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}