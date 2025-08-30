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
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [siteData, setSiteData] = useState(null)

  useEffect(() => {
    // Load site configuration
    fetch('/api/content/site.json')
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        return res.json()
      })
      .then(data => setSiteData(data))
      .catch(err => {
        console.error('Failed to load site data:', err)
        // Use fallback data
        setSiteData({
          siteName: "Vignesh KV — QA Engineer & Test Automation",
          brand: {
            owner: "K.V. Vignesh",
            tagline: "QA Engineer & Automation Specialist",
            phone: "+91 98439 91005",
            email: "vigneshkv18018@gmail.com",
            location: "Coimbatore, Tamil Nadu, India"
          },
          navigation: [
            {"label": "Home", "href": "/"},
            {"label": "Services", "href": "/services"},
            {"label": "Portfolio", "href": "/portfolio"},
            {"label": "About", "href": "/about"},
            {"label": "Contact", "href": "/contact"}
          ],
          social: [
            {"platform": "LinkedIn", "url": "https://www.linkedin.com/in/vignesh-kv"},
            {"platform": "GitHub", "url": "https://github.com/vignesh-kv"}
          ],
          copyright: "© 2025 Vignesh KV. All rights reserved."
        })
      })
  }, [])

  if (!siteData) {
    return (
      <html lang="en">
        <body className={inter.className}>
          <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        </body>
      </html>
    )
  }

  return (
    <html lang="en">
      <head>
        <title>{siteData.siteName}</title>
        <meta name="description" content="Freelance QA engineer and test automation specialist helping startups and enterprises ship bug-free web apps. Based in India, working globally." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {/* Header */}
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center">
              <Link href="/" className="mr-6 flex items-center space-x-2">
                <div className="font-bold text-xl">{siteData.brand.owner}</div>
                <div className="hidden sm:block text-sm text-muted-foreground">{siteData.brand.tagline}</div>
              </Link>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                {siteData.navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition-colors hover:text-foreground/80 ${
                      pathname === item.href ? 'text-foreground' : 'text-foreground/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="ml-auto flex items-center space-x-4">
                <div className="hidden lg:flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Phone className="h-4 w-4" />
                    <span>{siteData.brand.phone}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Mail className="h-4 w-4" />
                    <span>{siteData.brand.email}</span>
                  </div>
                </div>
                
                {/* Mobile menu button */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="md:hidden"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t bg-background md:hidden"
              >
                <nav className="container py-4 space-y-3">
                  {siteData.navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block text-sm font-medium transition-colors hover:text-foreground/80 ${
                        pathname === item.href ? 'text-foreground' : 'text-foreground/60'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="pt-3 border-t space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{siteData.brand.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{siteData.brand.email}</span>
                    </div>
                  </div>
                </nav>
              </motion.div>
            )}
          </header>

          {/* Main Content */}
          <AnimatePresence mode="wait">
            <motion.main
              key={pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              {children}
            </motion.main>
          </AnimatePresence>

          {/* Footer */}
          <footer className="border-t bg-muted/50">
            <div className="container py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                  <div className="font-bold text-lg">{siteData.brand.owner}</div>
                  <p className="text-sm text-muted-foreground">
                    Quality isn't just passing tests—it's protecting reputation and speed. I help teams release with confidence.
                  </p>
                  <div className="flex space-x-4">
                    {siteData.social.map((social) => (
                      <Link
                        key={social.platform}
                        href={social.url}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {social.platform}
                      </Link>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">Services</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><Link href="/services" className="hover:text-foreground transition-colors">Manual Testing</Link></li>
                    <li><Link href="/services" className="hover:text-foreground transition-colors">Test Automation</Link></li>
                    <li><Link href="/services" className="hover:text-foreground transition-colors">Performance Testing</Link></li>
                    <li><Link href="/services" className="hover:text-foreground transition-colors">QA Process</Link></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">Portfolio</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><Link href="/portfolio" className="hover:text-foreground transition-colors">Case Studies</Link></li>
                    <li><Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link></li>
                    <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4">Contact</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{siteData.brand.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{siteData.brand.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>{siteData.brand.email}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-8 mt-8 text-center text-sm text-muted-foreground">
                {siteData.copyright}
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}