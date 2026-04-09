import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: 'Amit Kumar | Full Stack Developer',
  description: 'Full Stack MERN Developer with 3+ years of experience building scalable, high-performance web applications. Expertise in React.js, Node.js, Express.js, MongoDB, and VPS deployment.',
  keywords: ['Full Stack Developer', 'MERN Stack', 'React.js', 'Node.js', 'MongoDB', 'Web Developer', 'Amit Kumar'],
  authors: [{ name: 'Amit Kumar' }],
  creator: 'Amit Kumar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Amit Kumar | Full Stack Developer',
    description: 'Building scalable, high-performance web applications',
    siteName: 'Amit Kumar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amit Kumar | Full Stack Developer',
    description: 'Building scalable, high-performance web applications',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
