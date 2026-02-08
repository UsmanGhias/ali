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
    default: 'Ali Raza - Senior Full Stack Developer | Blockchain Expert | Odoo Specialist',
    template: '%s | Ali Raza Portfolio'
  },
  description: 'Senior Full Stack Developer, Blockchain Expert & Odoo Specialist with 175+ successful projects. Specializing in MERN Stack, Shopify, WordPress, Blockchain Development, 3D Designing, and cutting-edge web technologies. Serving 65+ happy clients across 20+ countries.',
  keywords: [
    'Ali Raza',
    'Senior Full Stack Developer',
    'Blockchain Developer',
    'Blockchain Expert',
    'Crypto Development',
    'Odoo Developer',
    'Odoo Expert',
    'MERN Stack',
    'React Developer',
    'Next.js Developer',
    'Python Developer',
    'Shopify Developer',
    'WordPress Developer',
    '3D Designer',
    'Web Development',
    'Software Engineer',
    'Smart Contract Developer',
    'DeFi Development',
    'Web3 Developer',
    'NFT Development',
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
    title: 'Ali Raza - Senior Full Stack Developer | Blockchain Expert | Odoo Specialist',
    description: 'Senior Full Stack Developer, Blockchain Expert & Odoo Specialist with 175+ successful projects. Specializing in MERN Stack, Shopify, WordPress, Blockchain Development, and 3D Designing. Serving 65+ happy clients across 20+ countries.',
    siteName: 'Ali Raza Portfolio',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ali Raza - Senior Full Stack Developer & Blockchain Expert Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ali Raza - Senior Full Stack Developer | Blockchain Expert | Odoo Specialist',
    description: 'Senior Full Stack Developer, Blockchain Expert & Odoo Specialist with 175+ projects serving 65+ clients in 20+ countries.',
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#b5976e" />
      </head>
      <body className="font-sans antialiased">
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