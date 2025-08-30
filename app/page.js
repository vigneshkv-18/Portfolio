'use client'

export default function HomePage() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <header style={{ borderBottom: '1px solid #eee', paddingBottom: '20px', marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: '0', fontSize: '24px', color: '#333' }}>K.V. Vignesh</h1>
            <p style={{ margin: '5px 0 0 0', color: '#666' }}>QA Engineer & Automation Specialist</p>
          </div>
          <div style={{ display: 'flex', gap: '20px', fontSize: '14px' }}>
            <span>📍 Coimbatore, India</span>
            <span>📧 vigneshkv18018@gmail.com</span>
            <span>📞 +91 98439 91005</span>
          </div>
        </div>
        
        <nav style={{ marginTop: '20px', display: 'flex', gap: '30px' }}>
          <a href="/" style={{ color: '#0066cc', textDecoration: 'none', fontWeight: 'bold' }}>Home</a>
          <a href="/services" style={{ color: '#666', textDecoration: 'none' }}>Services</a>
          <a href="/portfolio" style={{ color: '#666', textDecoration: 'none' }}>Portfolio</a>
          <a href="/about" style={{ color: '#666', textDecoration: 'none' }}>About</a>
          <a href="/contact" style={{ color: '#666', textDecoration: 'none' }}>Contact</a>
        </nav>
      </header>
      
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '60px 0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', borderRadius: '12px', marginBottom: '60px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ background: 'rgba(255,255,255,0.2)', display: 'inline-block', padding: '8px 16px', borderRadius: '20px', marginBottom: '20px', fontSize: '14px' }}>
            QA for fast-moving teams
          </div>
          <h1 style={{ fontSize: '48px', fontWeight: 'bold', margin: '0 0 20px 0', lineHeight: '1.1' }}>
            Ship with confidence. Test smarter.
          </h1>
          <p style={{ fontSize: '20px', margin: '0 0 40px 0', opacity: '0.9' }}>
            I design pragmatic test strategies and durable automation that reduce regressions and speed up releases.
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => window.location.href = '/contact'}
              style={{ 
                background: 'white', 
                color: '#667eea', 
                padding: '15px 30px', 
                border: 'none', 
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Get a free QA audit →
            </button>
            <button 
              onClick={() => window.location.href = '/portfolio'}
              style={{ 
                background: 'transparent', 
                color: 'white', 
                padding: '15px 30px', 
                border: '2px solid white', 
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              View portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section style={{ textAlign: 'center', marginBottom: '60px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
          {['4+ years in QA', 'US Tax domain experience', 'Robot Framework + Python', 'Playwright & JMeter', '2× Super Star Award'].map((badge, i) => (
            <span key={i} style={{ background: '#f0f0f0', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', color: '#666' }}>
              {badge}
            </span>
          ))}
        </div>
      </section>

      {/* Problems & Solutions */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '20px' }}>Common QA challenges I solve</h2>
        <p style={{ textAlign: 'center', fontSize: '18px', color: '#666', marginBottom: '40px' }}>
          Turn testing bottlenecks into competitive advantages
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {[
            {
              title: "Bugs slipping into production?",
              body: "I apply risk-based test design and lightweight automation on critical paths."
            },
            {
              title: "Flaky test suites slowing you down?", 
              body: "I build locator-stable, CI-integrated packs with meaningful reports."
            },
            {
              title: "Seasonal traffic spikes?",
              body: "Performance baselines and thresholds keep you ahead of peak loads."
            }
          ].map((item, i) => (
            <div key={i} style={{ background: 'white', padding: '30px', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <div style={{ width: '40px', height: '40px', background: '#667eea', borderRadius: '8px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'white', fontSize: '20px' }}>✓</span>
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#333' }}>{item.title}</h3>
              <p style={{ color: '#666', lineHeight: '1.5' }}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Work */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '20px' }}>Featured Work</h2>
        <p style={{ textAlign: 'center', fontSize: '18px', color: '#666', marginBottom: '40px' }}>
          Real problems solved, measurable results delivered
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
          {[
            {
              title: "US Tax Portal — Stability Across Peak Season",
              description: "Zero Sev-1 production issues during peak season through targeted automation and risk-based testing.",
              link: "/portfolio/us-tax-portal-stability"
            },
            {
              title: "Web Automation Suite — Robot Framework + Python", 
              description: "95% test stability achieved with comprehensive automation framework and CI integration.",
              link: "/portfolio/web-automation-robot-python"
            }
          ].map((work, i) => (
            <div key={i} style={{ background: 'white', padding: '30px', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', cursor: 'pointer' }}
                 onClick={() => window.location.href = work.link}>
              <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#667eea' }}>{work.title}</h3>
              <p style={{ color: '#666', lineHeight: '1.5', marginBottom: '20px' }}>{work.description}</p>
              <span style={{ color: '#667eea', fontSize: '14px', fontWeight: 'bold' }}>View case study →</span>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#f8f9fa', padding: '60px 20px', borderRadius: '12px', marginBottom: '60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
          {[
            { icon: '👥', label: 'Years Experience', value: '4+' },
            { icon: '🏆', label: 'Super Star Awards', value: '2×' },
            { icon: '⚡', label: 'Regression Reduction', value: '40%' },
            { icon: '✅', label: 'Zero Sev-1 Issues', value: 'Peak Season' }
          ].map((stat, i) => (
            <div key={i}>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>{stat.icon}</div>
              <div style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '5px' }}>{stat.value}</div>
              <div style={{ fontSize: '14px', color: '#666' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#667eea', color: 'white', padding: '60px', borderRadius: '12px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '20px' }}>Ready to reduce regressions?</h2>
        <p style={{ fontSize: '18px', marginBottom: '30px', opacity: '0.9' }}>
          Book a 20-minute call for a quick QA gap assessment and a simple plan.
        </p>
        <button 
          onClick={() => window.location.href = '/contact'}
          style={{ 
            background: 'white', 
            color: '#667eea', 
            padding: '15px 30px', 
            border: 'none', 
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Book now →
        </button>
      </section>

      {/* Footer */}
      <footer style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid #eee', textAlign: 'center', color: '#666', fontSize: '14px' }}>
        <p>© 2025 Vignesh KV. All rights reserved.</p>
        <p style={{ marginTop: '10px' }}>Quality isn't just passing tests—it's protecting reputation and speed. I help teams release with confidence.</p>
      </footer>
    </div>
  )
}