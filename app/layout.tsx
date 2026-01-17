import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Zach Totaro | Photography',
  description: 'Professional photography portfolio showcasing landscapes, portraits, and artistic vision.',
  keywords: ['photography', 'portfolio', 'Zach Totaro', 'professional photographer'],
  openGraph: {
    title: 'Zach Totaro | Photography',
    description: 'Professional photography portfolio showcasing landscapes, portraits, and artistic vision.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-brand-navy text-brand-gray antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
