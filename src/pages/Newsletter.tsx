import React, { useState } from 'react'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement actual newsletter signup
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="container">
        <div style={{ 
          textAlign: 'center', 
          padding: '6rem 2rem',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '2rem'
          }}>
            ✅
          </div>
          <h1 style={{ marginBottom: '1rem' }}>Thanks for subscribing!</h1>
          <p style={{ 
            fontSize: '1.1rem', 
            color: '#64748b',
            lineHeight: '1.6'
          }}>
            You'll receive updates on Australia's key metrics and insights on building a better future.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="newsletter-content">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ marginBottom: '1rem' }}>Newsletter</h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#64748b',
            lineHeight: '1.6'
          }}>
            Stay updated on Australia's progress with monthly insights, data updates, and analysis on the metrics that matter.
          </p>
        </div>

        <div className="card" style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>What you'll get:</h2>
          <ul style={{ 
            lineHeight: '1.7',
            color: '#475569',
            paddingLeft: '1.5rem'
          }}>
            <li>Monthly metric updates with trend analysis</li>
            <li>Deep dives into policy changes affecting key indicators</li>
            <li>Expert commentary on Australia's economic performance</li>
            <li>Early access to new data projects and tools</li>
            <li>No spam, unsubscribe anytime</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>Subscribe</h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label 
              htmlFor="email" 
              style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: '500',
                color: '#374151'
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '1rem',
                outline: 'none',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#0066cc'}
              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
            />
          </div>

          <button 
            type="submit" 
            className="btn"
            style={{ width: '100%' }}
            disabled={!email}
          >
            Subscribe to Newsletter
          </button>

          <p style={{ 
            fontSize: '0.85rem', 
            color: '#9ca3af',
            marginTop: '1rem',
            textAlign: 'center'
          }}>
            By subscribing, you agree to receive monthly emails about Australia's progress metrics. 
            We respect your privacy and won't share your email.
          </p>
        </form>

      </div>
    </div>
  )
}

export default Newsletter