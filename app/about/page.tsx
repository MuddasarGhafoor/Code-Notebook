'use client'

import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  FaAddressCard,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaQuoteLeft,
  FaArrowRight,
  FaCode,
  FaDatabase,
  FaPlug,
  FaPaintBrush,
  FaCloudUploadAlt,
  FaAward,
  FaUsers,
  FaEye
} from 'react-icons/fa'
import { FiCheckCircle, FiMapPin, FiBriefcase, FiCalendar } from 'react-icons/fi'

export default function AboutPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message')
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  const socialLinks = [
    { href: 'https://muddasar-ali.vercel.app/', icon: FaAddressCard, label: 'Portfolio', color: 'hover:text-blue-600' },
    { href: 'https://www.linkedin.com/in/muddasar-ali-ghafoor/', icon: FaLinkedin, label: 'LinkedIn', color: 'hover:text-blue-600' },
    { href: 'https://github.com/MuddasarGhafoor', icon: FaGithub, label: 'GitHub', color: 'hover:text-gray-900 dark:hover:text-white' },
    { href: 'https://www.instagram.com/muddasaralighafoor', icon: FaInstagram, label: 'Instagram', color: 'hover:text-pink-600' },
    { href: 'https://www.facebook.com/profile.php?id=61574487827038', icon: FaFacebook, label: 'Facebook', color: 'hover:text-blue-700' },
  ]

  const values = [
    {
      icon: FaAward,
      title: 'Quality First',
      description: 'Delivering high-quality work that stands the test of time.'
    },
    {
      icon: FaUsers,
      title: 'Customer Focus',
      description: 'Understanding client needs and delivering solutions that exceed expectations.'
    },
    {
      icon: FaEye,
      title: 'Transparency',
      description: 'Clear communication and honest feedback throughout the process.'
    }
  ]

  const skills = [
    { name: 'Next JS', level: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'React JS', level: 85, color: 'from-blue-600 to-blue-400' },
    { name: 'React Native', level: 75, color: 'from-cyan-500 to-teal-500' },
    { name: 'SQL', level: 85, color: 'from-green-500 to-emerald-500' },
    { name: 'CSS', level: 95, color: 'from-yellow-500 to-orange-500' },
  ]

  return (
    <div ref={containerRef} className="relative">
      {/* Floating Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-20"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
            }}
            animate={{
              y: ['0%', '100%', '0%'],
              x: ['0%', '50%', '0%'],
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-20 py-20">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-2xl"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-gray-200 dark:border-gray-700 shadow-2xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.2
                }}
                className="relative flex-shrink-0"
              >
                <motion.div
                  className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
                <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-1">
                  <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center text-4xl font-bold text-gray-900 dark:text-white">
                    MA
                  </div>
                </div>
              </motion.div>

              <div className="flex-1">
                <motion.h1
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
                >
                  Muddasar Ali
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-medium"
                >
                  Software Engineer
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600 dark:text-gray-400"
                >
                  <span className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                    <FiMapPin className="w-4 h-4" />
                    Lahore, Pakistan
                  </span>
                  <span className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                    <FiBriefcase className="w-4 h-4" />
                    Developer
                  </span>
                  <span className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                    <FiCalendar className="w-4 h-4" />
                    Since 2024
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex gap-2 mt-4"
                >
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={{ scale: 1.2, y: -3, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 ${social.color} transition-all duration-300 hover:shadow-lg`}
                    >
                      <social.icon className="w-4 h-4" />
                    </motion.a>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Quote Section */}
        <motion.section
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 dark:from-blue-600/5 dark:via-purple-600/5 dark:to-pink-600/5 rounded-3xl p-8 md:p-12 border border-gray-200 dark:border-gray-700">
            <FaQuoteLeft className="w-12 h-12 text-blue-600/20 dark:text-blue-400/20 mb-4" />
            <blockquote className="text-xl md:text-2xl font-light text-gray-700 dark:text-gray-300 leading-relaxed">
              "Code is not just about making computers do things. It&apos;s about making people&apos;s lives easier, one line at a time."
            </blockquote>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">— Muddasar Ali</p>
          </div>
        </motion.section>

        {/* What I Do */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center">
            What I <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Do</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Large Card + 2 Small Cards Below */}
            <div className="lg:col-span-2 space-y-6">
              {/* Large Card - Full Stack Web Dev */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 dark:from-blue-600/10 dark:via-purple-600/10 dark:to-pink-600/10 p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 flex-1"
              >
                <div className="relative z-10 h-full flex flex-col">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4"
                  >
                    <FaCode className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Full Stack Web Development</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Building modern, scalable web applications with expertise in both frontend and backend technologies.
                  </p>
                </div>
              </motion.div>

              {/* Two Small Cards Below - Database & API Integrations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-amber-600/20 to-orange-600/20 dark:from-amber-600/10 dark:to-orange-600/10 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 h-full"
                >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-3"
                  >
                    <FaDatabase className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Database Management</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    Designing and optimizing databases with PostgreSQL, MongoDB, and Prisma for scalable applications.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-cyan-600/20 to-blue-600/20 dark:from-cyan-600/10 dark:to-blue-600/10 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 h-full"
                >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-3"
                  >
                    <FaPlug className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">API Integrations</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    Building and consuming RESTful APIs, GraphQL, and third-party integrations for seamless data flow.
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Right Column - Two Small Cards (UI/UX Design & Deployment/Hosting) */}
            <div className="space-y-6 flex flex-col">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="flex-1 p-6 rounded-2xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 dark:from-purple-600/10 dark:to-pink-600/10 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-3"
                >
                  <FaPaintBrush className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">UI/UX Design</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Creating intuitive, responsive, and pixel-perfect user interfaces with modern design principles.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="flex-1 p-6 rounded-2xl bg-gradient-to-br from-green-600/20 to-teal-600/20 dark:from-green-600/10 dark:to-teal-600/10 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center mb-3"
                >
                  <FaCloudUploadAlt className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Deployment & Hosting</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Deploying and hosting applications on Vercel, Netlify, AWS, and Docker for production environments.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Values */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="overflow-hidden"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Values</span>
          </h2>
          <div className="grid grid-cols-1 m-4 md:grid-cols-3 gap-6">
            {values.map((item, index) => {
              const colors = [
                'from-blue-600/20 to-cyan-600/20 dark:from-blue-600/10 dark:to-cyan-600/10',
                'from-purple-600/20 to-pink-600/20 dark:from-purple-600/10 dark:to-pink-600/10',
                'from-green-600/20 to-teal-600/20 dark:from-green-600/10 dark:to-teal-600/10'
              ]
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03 }}
                  className={`text-center p-6 rounded-2xl bg-gradient-to-br ${colors[index]} border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
                    className="text-4xl flex justify-center mb-3"
                  >
                    <item.icon className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-200 dark:border-gray-700 pt-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Stack</span>
          </h2>
          <div className="grid grid-cols-1 gap-4 max-w-2xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                  <span className="text-gray-500 dark:text-gray-400">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-gray-200 dark:border-gray-700 pt-12"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5 p-8 md:p-12 border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
            <motion.div
              className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"
              animate={{ x: [0, 50, -30, 0], y: [0, -30, 50, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"
              animate={{ x: [0, -50, 30, 0], y: [0, 30, -50, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative z-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                  Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Connect</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Have a project in mind or just want to chat? I'd love to hear from you!
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-6 rounded-2xl flex items-center justify-center gap-3 border border-green-200 dark:border-green-800"
                >
                  <FiCheckCircle className="w-7 h-7" />
                  <span className="text-lg font-medium">Message sent successfully! ✨</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
                  {error && (
                    <div className="bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 p-4 rounded-xl border border-red-200 dark:border-red-800">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isLoading}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50 disabled:cursor-not-allowed"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Muddasar"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        disabled={isLoading}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50 disabled:cursor-not-allowed"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="xyz@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      disabled={isLoading}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Your message here..."
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="group w-full md:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                          <FaArrowRight className="w-4 h-4" />
                        </motion.span>
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}