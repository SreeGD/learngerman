import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LearnGerman — Medical Edition',
  description: 'Learn German for medical practice. Built for Anvi.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className="h-full">
      <body className="min-h-full bg-[#F8FAFC]">{children}</body>
    </html>
  )
}
