export default function SimpleTest() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>QA Portfolio Website - Vignesh KV</h1>
      <p>QA Engineer & Test Automation Specialist</p>
      
      <nav style={{ margin: '20px 0', display: 'flex', gap: '20px' }}>
        <a href="/" style={{ color: '#0066cc' }}>Home</a>
        <a href="/services" style={{ color: '#0066cc' }}>Services</a>
        <a href="/portfolio" style={{ color: '#0066cc' }}>Portfolio</a>
        <a href="/about" style={{ color: '#0066cc' }}>About</a>
        <a href="/contact" style={{ color: '#0066cc' }}>Contact</a>
      </nav>
      
      <div style={{ background: '#f5f5f5', padding: '30px', borderRadius: '8px', margin: '20px 0' }}>
        <h2>Ship with confidence. Test smarter.</h2>
        <p>I design pragmatic test strategies and durable automation that reduce regressions and speed up releases.</p>
        
        <div style={{ margin: '20px 0' }}>
          <strong>Experience:</strong> 4+ years in QA<br/>
          <strong>Specialties:</strong> Robot Framework, Python, Playwright, JMeter<br/>
          <strong>Location:</strong> Coimbatore, Tamil Nadu, India<br/>
          <strong>Contact:</strong> vigneshkv18018@gmail.com | +91 98439 91005
        </div>
        
        <button 
          onClick={() => window.location.href = '/contact'}
          style={{ 
            background: '#0066cc', 
            color: 'white', 
            padding: '10px 20px', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Get a free QA audit
        </button>
      </div>
      
      <div style={{ margin: '20px 0' }}>
        <h3>Services</h3>
        <ul>
          <li><strong>Manual & Functional Testing</strong> - Requirements analysis, test case design, cross-browser testing</li>
          <li><strong>Test Automation</strong> - Robot Framework + Python, Playwright, CI integration</li>
          <li><strong>Performance Testing</strong> - JMeter scenarios, baseline monitoring</li>
          <li><strong>QA Process & Tooling</strong> - Bug lifecycle management, test reporting</li>
        </ul>
      </div>
      
      <div style={{ margin: '20px 0' }}>
        <h3>Featured Work</h3>
        <div style={{ display: 'grid', gap: '10px' }}>
          <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
            <h4>US Tax Filing Portal — Zero Production Issues</h4>
            <p>Risk-based test design and targeted automation improved stability during peak season</p>
          </div>
          <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
            <h4>Web Automation Suite — Robot Framework + Python</h4>
            <p>Comprehensive test automation framework with self-healing locators and CI integration</p>
          </div>
        </div>
      </div>
    </div>
  )
}