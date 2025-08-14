import React from 'react'
import { Link } from 'react-router-dom'
import MetricCard from '../components/MetricCard'
import { keyMetrics } from '../data/metrics'

function Home() {
  const featuredMetrics = keyMetrics

  return (
    <div className="container">
      <section className="hero-section">
        <h1 className="hero-title">
          Building a Better Australia 🏗️
        </h1>
        <p className="hero-description">
          Tracking the metrics that matter for Australia's progress. 
          Data-driven insights on energy, housing, productivity, and innovation.
        </p>
        <div className="hero-cta">
          <Link to="/about" className="btn">
            Learn More
          </Link>
        </div>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
          Key Performance Indicators
        </h2>
        <div className="grid grid-3">
          {featuredMetrics.map(metric => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>
      </section>

    </div>
  )
}

export default Home