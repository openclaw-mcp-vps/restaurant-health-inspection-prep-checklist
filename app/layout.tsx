import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InspectReady – Restaurant Health Inspection Prep Checklist',
  description: 'Interactive digital checklist for restaurant health inspections. Location-based checklists, photo evidence, staff training, and compliance tracking.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c6b2b4ff-6131-4196-9306-849ce0ca7226"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
