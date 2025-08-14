import React from 'react'
import { Link, useLocation } from 'react-router-dom'

interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  const location = useLocation()

  const isActive = (path: string) => {
    return location.pathname === path ? 'active' : ''
  }

  return (
    <div>
      <header className="header">
        <div className="container">
          <nav className="nav">
            <Link to="/" className="logo">
              Build Australia 🏗️🇦🇺
            </Link>
            
            <div className="nav-links">
              <Link 
                to="/projects" 
                className={`nav-link ${isActive('/projects') ? 'active' : ''}`}
              >
                <span className="nav-link-full">Projects & Tools</span>
                <span className="nav-link-short">Projects</span>
              </Link>
              <Link 
                to="/essays" 
                className={`nav-link ${isActive('/essays') ? 'active' : ''}`}
              >
                Essays
              </Link>
              <Link 
                to="/about" 
                className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              >
                About
              </Link>
              <Link 
                to="/newsletter" 
                className="btn btn-nav"
              >
                Newsletter
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {children}
      </main>

      <footer style={{
        marginTop: '4rem',
        padding: '2rem 0',
        borderTop: '1px solid #e2e8f0',
        color: '#64748b',
        fontSize: '0.9rem'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <p>Building a better Australia through data-driven insights</p>
            <p style={{ marginTop: '0.5rem' }}>
              Data sourced from Australian government agencies and research institutions
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout