import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BackgroundEffects from '@/components/BackgroundEffects'
import ReadingProgress from '@/components/ReadingProgress'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Code Notebook',
  description: 'A simple blog about coding and technology',
  keywords: 'coding, programming, web development, tech blog',
  authors: [{ name: 'Code Notebook' }],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <BackgroundEffects />
        <Navbar />
        <ReadingProgress />
        <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}