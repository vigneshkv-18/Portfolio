'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ArrowRight, Calendar, Briefcase, Target, CheckCircle, AlertTriangle } from 'lucide-react'

export default function PortfolioDetailPage() {
  const params = useParams()
  const [portfolioItem, setPortfolioItem] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (params?.slug) {
      fetch(`/api/portfolio/${params.slug}`)
        .then(res => res.json())
        .then(data => {
          if (data.error) {
            console.error('Portfolio item not found')
          } else {
            setPortfolioItem(data)
          }
        })
        .catch(err => console.error('Failed to load portfolio item:', err))
        .finally(() => setIsLoading(false))
    }
  }, [params?.slug])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!portfolioItem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Portfolio item not found</h1>
          <Button asChild>
            <Link href="/portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="flex flex-col">
      {/* Back Navigation */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost">
            <Link href="/portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-sm">
                  <Briefcase className="w-4 h-4 mr-1" />
                  {portfolioItem.role}
                </Badge>
                <Badge variant="outline" className="text-sm">
                  {portfolioItem.industry}
                </Badge>
                <Badge variant="outline" className="text-sm">
                  <Calendar className="w-4 h-4 mr-1" />
                  {portfolioItem.timeline}
                </Badge>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                {portfolioItem.title}
              </h1>
              
              <p className="text-xl text-muted-foreground">
                {portfolioItem.summary}
              </p>
            </div>

            {/* Tools & Technologies */}
            {portfolioItem.tools && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {portfolioItem.tools.map((tool, index) => (
                    <Badge key={index} variant="secondary">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      {portfolioItem.gallery && portfolioItem.gallery.length > 0 && (
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {portfolioItem.gallery.map((image, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <div className="relative rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src={image}
                      alt={`${portfolioItem.title} - Image ${index + 1}`}
                      width={600}
                      height={400}
                      className="w-full h-auto"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Project Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Challenges */}
            {portfolioItem.challenges && (
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
                      <AlertTriangle className="h-6 w-6 text-red-600" />
                    </div>
                    <CardTitle className="text-xl">Challenges</CardTitle>
                    <CardDescription>Key problems that needed solving</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {portfolioItem.challenges.map((challenge, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Actions */}
            {portfolioItem.actions && (
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">Approach</CardTitle>
                    <CardDescription>Solutions implemented to address challenges</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {portfolioItem.actions.map((action, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Outcomes */}
            {portfolioItem.outcomes && (
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <CardTitle className="text-xl">Results</CardTitle>
                    <CardDescription>Measurable outcomes and impact</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {portfolioItem.outcomes.map((outcome, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            className="bg-primary rounded-2xl p-12 text-center text-primary-foreground max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Want similar results for your product?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how I can help improve your testing processes and product quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg" 
                variant="secondary"
                className="group"
              >
                <Link href="/contact">
                  Let's talk
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                <Link href="/portfolio">
                  View more case studies
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}