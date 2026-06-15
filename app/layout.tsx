import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ContractorTax — Track Tax Deductions Automatically',
  description: 'Automatically track business expenses, mileage, and quarterly taxes. Built for independent contractors and gig workers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="611c9fa6-6f16-488b-a436-9a394c8f41ce"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
