'use client'

import { Inter } from 'next/font/google'
import './globals.css'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  // Simplified layout without complex loading
  return (
    <html lang="en">
      <head>
        <title>Vignesh KV — QA Engineer & Test Automation</title>
        <meta name="description" content="Freelance QA engineer and test automation specialist helping startups and enterprises ship bug-free web apps. Based in India, working globally." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </body>
    </html>
  )
}