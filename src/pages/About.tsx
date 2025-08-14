import React from 'react'

function About() {
  return (
    <div className="container">
      <section style={{ marginBottom: '3rem' }}>
        <h1>About Build Australia</h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: '#64748b',
          maxWidth: '700px',
          lineHeight: '1.6'
        }}>
          Building a better Australia through data-driven insights and evidence-based policy analysis.
        </p>
      </section>

      <div style={{ maxWidth: '800px' }}>
        <section style={{ marginBottom: '3rem' }}>
          <h2>Our Mission</h2>
          <p style={{ lineHeight: '1.7' }}>
            Australia faces significant challenges in energy, housing, productivity, and innovation. 
            Too often, policy debates lack clear metrics and data-driven analysis. Build Australia 
            aims to change that by tracking the indicators that truly matter for long-term prosperity.
          </p>
          <p style={{ lineHeight: '1.7' }}>
            We believe that better data leads to better decisions. By making key performance 
            indicators accessible and understandable, we can foster more informed public discourse 
            and evidence-based policy making.
          </p>
        </section>

        <section style={{ marginBottom: '3rem' }}>
          <h2>What We Track</h2>
          <div className="grid grid-2" style={{ marginTop: '2rem' }}>
            <div>
              <h3 style={{ color: '#0066cc' }}>🔋 Energy & Climate</h3>
              <ul style={{ lineHeight: '1.6', color: '#64748b' }}>
                <li>Residential and commercial electricity prices</li>
                <li>Renewable energy penetration by state</li>
                <li>Grid reliability and emissions intensity</li>
              </ul>
            </div>
            <div>
              <h3 style={{ color: '#0066cc' }}>🏠 Housing</h3>
              <ul style={{ lineHeight: '1.6', color: '#64748b' }}>
                <li>House price to income ratios</li>
                <li>Housing supply and approvals</li>
                <li>Rental affordability and vacancy rates</li>
              </ul>
            </div>
            <div>
              <h3 style={{ color: '#0066cc' }}>📈 Economic Performance</h3>
              <ul style={{ lineHeight: '1.6', color: '#64748b' }}>
                <li>Labour and multifactor productivity</li>
                <li>GDP per capita growth</li>
                <li>Industry competitiveness metrics</li>
              </ul>
            </div>
            <div>
              <h3 style={{ color: '#0066cc' }}>🧬 Innovation</h3>
              <ul style={{ lineHeight: '1.6', color: '#64748b' }}>
                <li>R&D expenditure by sector</li>
                <li>Patent applications and citations</li>
                <li>University-industry collaboration</li>
              </ul>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}

export default About