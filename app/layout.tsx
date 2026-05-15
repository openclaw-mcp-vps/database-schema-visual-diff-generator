import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Schema Diff — Visual Database Schema Comparisons',
  description: 'Generate visual diagrams showing before/after database schemas with highlighted changes for code reviews and documentation.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="020c5f07-1fd9-4159-a009-1925bbe179d8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
