import React from 'react'
import { Metric } from '../data/metrics'

interface MetricCardProps {
  metric: Metric
}

function MetricCard({ metric }: MetricCardProps) {
  const formatValue = (value: number | null, unit: string) => {
    if (value === null) return 'Coming Soon'
    
    if (unit === 'AUD') {
      return new Intl.NumberFormat('en-AU', {
        style: 'currency',
        currency: 'AUD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value)
    }
    
    return value.toLocaleString('en-AU', { 
      minimumFractionDigits: unit.includes('%') || unit.includes('ratio') ? 1 : 0,
      maximumFractionDigits: unit.includes('ratio') ? 1 : 2
    })
  }

  return (
    <div className="card metric-card">
      <div>
        <h3 style={{ marginBottom: '1rem', color: '#1e293b', fontSize: '1.1rem' }}>
          {metric.name}
        </h3>
        
        <div className="metric-value">
          {formatValue(metric.currentValue, metric.unit)}
        </div>
        
        <div className="metric-unit">
          {metric.unit}
        </div>
        
        <div className="metric-trend trend-stable">
          → No data yet
        </div>
      </div>
      
      <div>
        <p style={{ 
          fontSize: '0.85rem', 
          color: '#64748b',
          lineHeight: '1.3',
          marginBottom: '1rem'
        }}>
          {metric.description}
        </p>
        
        <div style={{
          fontSize: '0.75rem',
          color: '#94a3b8'
        }}>
          Source: {metric.source}
        </div>
      </div>
    </div>
  )
}

export default MetricCard