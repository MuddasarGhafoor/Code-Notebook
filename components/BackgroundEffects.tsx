'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function BackgroundEffects() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden max-w-full">
      {/* Base gradient - Soft for light mode, dark for dark mode */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100/80 via-white/80 to-blue-100/80 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800"></div>

      {/* Animated gradient orbs - softer for light mode */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-blue-300/20 to-cyan-300/20 dark:from-blue-600/10 dark:to-cyan-600/10 blur-3xl"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -40, 80, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-purple-300/20 to-pink-300/20 dark:from-purple-600/10 dark:to-pink-600/10 blur-3xl"
        animate={{
          x: [0, -80, 40, 0],
          y: [0, 40, -80, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-amber-300/15 to-orange-300/15 dark:from-amber-600/5 dark:to-orange-600/5 blur-3xl"
        animate={{
          scale: [1, 1.1, 0.9, 1],
          opacity: [0.3, 0.5, 0.2, 0.3],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Mouse-follow glow - subtle in both modes */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-blue-500/5 to-purple-500/5 dark:from-blue-500/3 dark:to-purple-500/3 blur-3xl"
        animate={{
          x: mousePosition.x - 50 + '%',
          y: mousePosition.y - 50 + '%',
        }}
        transition={{
          type: "spring",
          damping: 40,
          stiffness: 30,
          mass: 0.8,
        }}
      />

      {/* Floating particles - very subtle in light mode */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full bg-blue-400/15 dark:bg-blue-400/10"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
              opacity: Math.random() * 0.3 + 0.1,
            }}
            animate={{
              y: [null, Math.random() * 100 + '%'],
              x: [null, Math.random() * 100 + '%'],
              opacity: [null, Math.random() * 0.3 + 0.1],
            }}
            transition={{
              duration: 25 + Math.random() * 35,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10,
            }}
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
            }}
          />
        ))}
      </div>

      {/* Subtle grid overlay - lighter in light mode */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_0.3px,transparent_1px)] dark:bg-[radial-gradient(#374151_0.2px,transparent_1px)] bg-[length:60px_60px] opacity-[0.15] dark:opacity-10"></div>

      {/* Animated gradient mesh - very subtle in light mode */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.05] dark:opacity-5 max-w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mesh" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <pattern id="pattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M50 0L0 0 0 50" fill="none" stroke="url(#mesh)" strokeWidth="0.3" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#pattern)" />
      </svg>
    </div>
  )
}