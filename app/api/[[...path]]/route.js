import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import fs from 'fs'
import path from 'path'

// MongoDB connection
let client = null

async function connectToDatabase() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
  }
  return client.db('qa_portfolio')
}

// Content loading helper
function loadContent(filePath) {
  try {
    const fullPath = path.join(process.cwd(), 'content', filePath)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    return JSON.parse(fileContents)
  } catch (error) {
    console.error(`Error loading content from ${filePath}:`, error)
    return null
  }
}

// Contact form handler
async function handleContact(request) {
  try {
    const body = await request.json()
    const { name, email, company, country, message, budget } = body

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    const db = await connectToDatabase()
    const submission = {
      name: name.trim(),
      email: email.toLowerCase().trim(),
      company: company?.trim() || '',
      country: country?.trim() || '',
      message: message.trim(),
      budget: budget || '',
      submittedAt: new Date(),
      status: 'new'
    }

    const result = await db.collection('contact_submissions').insertOne(submission)

    return NextResponse.json({
      ok: true,
      message: 'Thank you for your message! I\'ll get back to you within 24 hours.',
      id: result.insertedId
    })

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { ok: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}

// Content API handlers
async function handleContentRequest(pathname) {
  try {
    // Remove leading slash and .json extension if present
    const cleanPath = pathname.replace(/^\//, '').replace(/\.json$/, '')
    
    // Handle different content types
    if (cleanPath.startsWith('content/')) {
      // Direct content file access
      const contentPath = cleanPath.replace('content/', '') + '.json'
      const content = loadContent(contentPath)
      
      if (!content) {
        return NextResponse.json(
          { error: 'Content not found' },
          { status: 404 }
        )
      }
      
      return NextResponse.json(content)
    }

    // Handle portfolio items
    if (cleanPath.startsWith('portfolio/')) {
      const slug = cleanPath.replace('portfolio/', '')
      const portfolioItem = loadContent(`collections/portfolio/${slug}.json`)
      
      if (!portfolioItem) {
        return NextResponse.json(
          { error: 'Portfolio item not found' },
          { status: 404 }
        )
      }
      
      return NextResponse.json(portfolioItem)
    }

    // Handle collections
    if (cleanPath === 'portfolio') {
      const portfolio = loadContent('collections/portfolio.json')
      return NextResponse.json(portfolio || { items: [] })
    }

    // Handle pages
    const pageContent = loadContent(`pages/${cleanPath}.json`)
    if (pageContent) {
      return NextResponse.json(pageContent)
    }

    return NextResponse.json(
      { error: 'Content not found' },
      { status: 404 }
    )

  } catch (error) {
    console.error('Content request error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Search handler
async function handleSearch(request) {
  try {
    const url = new URL(request.url)
    const query = url.searchParams.get('q')

    if (!query) {
      return NextResponse.json({ results: [] })
    }

    const searchResults = []

    // Search in portfolio
    const portfolio = loadContent('collections/portfolio.json')
    if (portfolio?.items) {
      portfolio.items.forEach(item => {
        if (
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.summary.toLowerCase().includes(query.toLowerCase())
        ) {
          searchResults.push({
            type: 'portfolio',
            title: item.title,
            href: `/portfolio/${item.slug}`,
            snippet: item.summary
          })
        }
      })
    }

    // Search in services
    const services = loadContent('pages/services.json')
    if (services?.services) {
      services.services.forEach(service => {
        if (
          service.title.toLowerCase().includes(query.toLowerCase()) ||
          service.bullets.some(bullet => bullet.toLowerCase().includes(query.toLowerCase()))
        ) {
          searchResults.push({
            type: 'service',
            title: service.title,
            href: '/services',
            snippet: service.bullets.join(', ')
          })
        }
      })
    }

    return NextResponse.json({ results: searchResults })

  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}

// Newsletter subscription handler
async function handleNewsletter(request) {
  try {
    const body = await request.json()
    const { email } = body

    if (!email) {
      return NextResponse.json(
        { ok: false, error: 'Email is required' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    const db = await connectToDatabase()
    
    // Check if already subscribed
    const existing = await db.collection('newsletter_subscribers').findOne({ email: email.toLowerCase() })
    if (existing) {
      return NextResponse.json({
        ok: true,
        message: 'You\'re already subscribed!'
      })
    }

    const subscription = {
      email: email.toLowerCase().trim(),
      subscribedAt: new Date(),
      status: 'active'
    }

    await db.collection('newsletter_subscribers').insertOne(subscription)

    return NextResponse.json({
      ok: true,
      message: 'Successfully subscribed to newsletter!'
    })

  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      { ok: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}

// Main route handler
export async function GET(request, { params }) {
  const pathname = params?.path ? params.path.join('/') : ''

  if (pathname === 'search') {
    return handleSearch(request)
  }

  return handleContentRequest(pathname)
}

export async function POST(request, { params }) {
  const pathname = params?.path ? params.path.join('/') : ''

  switch (pathname) {
    case 'contact':
      return handleContact(request)
    case 'newsletter':
      return handleNewsletter(request)
    default:
      return NextResponse.json(
        { error: 'Endpoint not found' },
        { status: 404 }
      )
  }
}

// Handle other methods
export async function PUT(request, { params }) {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

export async function DELETE(request, { params }) {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}