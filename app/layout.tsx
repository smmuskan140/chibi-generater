import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Chibi Generator - Create Your Perfect Chibi Avatar',
  description: 'Upload your photo and generate a cute chibi avatar with customizable hair, clothes, and more!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
