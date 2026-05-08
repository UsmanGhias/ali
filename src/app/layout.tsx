import React from 'react'
import type { Metadata } from 'next'
// import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'react-hot-toast'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/react'

// const inter = Inter({ 
//   subsets: ['latin'],
//   variable: '--font-inter',
//   display: 'swap',
// })

// const jetbrainsMono = JetBrains_Mono({
//   subsets: ['latin'],
//   variable: '--font-jetbrains-mono',
//   display: 'swap',
// })

export const metadata: Metadata = {
  title: {
    default: 'Ali Raza - Senior AI/ML Engineer | VS Code Portfolio',
    template: '%s | Ali Raza Portfolio'
  },
  description: 'Senior AI/ML Engineer delivering production-grade machine learning systems, predictive analytics, and intelligent automation. Serving global clients with end-to-end ML delivery and MLOps.',
  keywords: [
    'Ali Raza',
    'Senior AI/ML Engineer',
    'Machine Learning Engineer',
    'Data Scientist',
    'MLOps Engineer',
    'NLP Engineer',
    'Computer Vision Engineer',
    'Generative AI',
    'LLMs',
    'Predictive Analytics',
    'AI Automation',
    'Python Developer',
    'Data Science',
    'Model Deployment',
    'Pakistan Developer'
  ],
  authors: [{ name: 'Ali Raza', url: 'https://ali-raza.dev' }],
  creator: 'Ali Raza',
  publisher: 'Ali Raza',
  metadataBase: new URL('https://ali-raza.dev'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ali-raza.dev',
    title: 'Ali Raza - Senior AI/ML Engineer | Data Science & MLOps',
    description: 'Senior AI/ML Engineer delivering production-grade machine learning systems, predictive analytics, and intelligent automation.',
    siteName: 'Ali Raza Portfolio',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ali Raza - Senior AI/ML Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ali Raza - Senior AI/ML Engineer | Data Science & MLOps',
    description: 'Senior AI/ML Engineer delivering production-grade ML systems, analytics, and intelligent automation.',
    images: ['/images/og-image.jpg'],
    creator: '@ali-raza',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#b5976e" />
      </head>
      <body className="font-mono antialiased overflow-hidden" style={{ background: '#1e1e1e' }}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
          <SpeedInsights />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'var(--background)',
                color: 'var(--foreground)',
                border: '1px solid var(--border)',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
} 