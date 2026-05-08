'use client'

import React, { useState } from 'react'

interface Project {
  title: string
  client: string
  description: string
  stack: string[]
  metrics: { label: string; value: string }[]
  status: 'completed' | 'ongoing'
  icon: string
  color: string
}

const projects: Project[] = [
  {
    title: 'Healthcare Predictive Analytics Platform',
    client: 'Multiple Healthcare Providers',
    description: 'Patient flow forecasting & resource planning system. Real-time dashboards for hospital management with 99.9% uptime.',
    icon: '🏥',
    color: '#4ec9b0',
    status: 'completed',
    stack: ['Python', 'PyTorch', 'PostgreSQL', 'FastAPI', 'MLflow', 'Docker'],
    metrics: [
      { label: 'Uptime',       value: '99.9%' },
      { label: 'Active Users', value: '500+'  },
      { label: 'Satisfaction', value: '4.8/5' },
    ],
  },
  {
    title: 'Real Estate AI — Lead Intelligence System',
    client: 'Dispo Genius, USA',
    description: 'AI-powered real estate automation platform with lead scoring, predictive market analytics, and automated workflows.',
    icon: '🏠',
    color: '#569cd6',
    status: 'completed',
    stack: ['Python', 'AI/ML', 'FastAPI', 'Property Management'],
    metrics: [
      { label: 'Client Engagement', value: '+30%' },
    ],
  },
  {
    title: 'Inventory Demand Forecasting — Automotive',
    client: 'Partsnord Europe AB',
    description: 'Time-series forecasting for automotive parts inventory. Reduced stock-outs and overstock using advanced ML models.',
    icon: '🚗',
    color: '#dcdcaa',
    status: 'ongoing',
    stack: ['Python', 'Time Series', 'PyTorch', 'MLOps'],
    metrics: [],
  },
  {
    title: 'NLP Text Classification Pipeline',
    client: 'Global Client',
    description: 'Multi-class document classification system using fine-tuned Transformer models with sub-100ms inference latency.',
    icon: '📄',
    color: '#c586c0',
    status: 'completed',
    stack: ['Python', 'Hugging Face', 'Transformers', 'FastAPI'],
    metrics: [
      { label: 'Accuracy', value: '94.2%' },
      { label: 'Latency',  value: '<100ms' },
    ],
  },
  {
    title: 'Computer Vision Quality Inspector',
    client: 'Manufacturing Client',
    description: 'Automated defect detection for manufacturing lines using custom CNN architecture. Near-perfect precision & recall.',
    icon: '👁️',
    color: '#ce9178',
    status: 'completed',
    stack: ['Python', 'PyTorch', 'OpenCV', 'Docker'],
    metrics: [
      { label: 'Precision',   value: '97.8%' },
      { label: 'Recall Rate', value: '96.5%' },
    ],
  },
]

export function ProjectsEditor() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="p-6 space-y-5" style={{ color: '#d4d4d4' }}>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-xs uppercase tracking-widest font-semibold" style={{ color: '#858585' }}>
          Projects — 50+ Delivered Globally
        </h2>
        <span
          className="text-xs px-2 py-0.5 rounded"
          style={{ background: 'rgba(63,185,80,0.12)', color: '#3fb950', border: '1px solid rgba(63,185,80,0.3)' }}
        >
          Healthcare · Finance · Real Estate · Manufacturing
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden cursor-pointer transition-all hover:scale-[1.02]"
            style={{
              background: '#252526',
              border: `1px solid ${active === i ? p.color + '88' : '#3e3e42'}`,
              boxShadow: active === i ? `0 0 16px ${p.color}22` : 'none',
            }}
            onClick={() => setActive(active === i ? null : i)}
          >
            {/* Card header */}
            <div
              className="p-4"
              style={{ borderBottom: active === i ? `1px solid ${p.color}33` : '1px solid transparent' }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: `${p.color}18`, border: `1px solid ${p.color}44` }}
                  >
                    {p.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold leading-tight" style={{ color: p.color }}>{p.title}</h3>
                    <span className="text-xs mt-0.5" style={{ color: '#858585' }}>{p.client}</span>
                  </div>
                </div>
                <span
                  className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                  style={
                    p.status === 'ongoing'
                      ? { background: 'rgba(220,188,68,0.12)', color: '#dcdcaa', border: '1px solid rgba(220,188,68,0.3)' }
                      : { background: 'rgba(63,185,80,0.12)', color: '#3fb950', border: '1px solid rgba(63,185,80,0.3)' }
                  }
                >
                  {p.status === 'ongoing' ? '🔄 Ongoing' : '✅ Done'}
                </span>
              </div>

              <p className="text-xs mt-3 leading-relaxed" style={{ color: '#cccccc' }}>{p.description}</p>
            </div>

            {/* Expanded details */}
            {active === i && (
              <div className="px-4 pb-4 pt-3 space-y-3">
                {p.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {p.metrics.map(m => (
                      <div
                        key={m.label}
                        className="rounded-lg px-3 py-1.5 text-center"
                        style={{ background: `${p.color}11`, border: `1px solid ${p.color}33` }}
                      >
                        <div className="text-sm font-bold" style={{ color: p.color }}>{m.value}</div>
                        <div className="text-xs" style={{ color: '#858585' }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map(t => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded"
                      style={{ background: '#2d2d2d', color: '#9cdcfe', border: '1px solid #3e3e42' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Collapsed footer */}
            {active !== i && (
              <div className="px-4 pb-3 flex flex-wrap gap-1.5">
                {p.stack.slice(0, 3).map(t => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded"
                    style={{ background: '#2d2d2d', color: '#858585', border: '1px solid #3e3e42' }}
                  >
                    {t}
                  </span>
                ))}
                {p.stack.length > 3 && (
                  <span className="text-xs px-2 py-0.5 rounded" style={{ color: '#6c6c6c' }}>
                    +{p.stack.length - 3} more
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-center pt-2" style={{ color: '#6c6c6c' }}>
        Click a card to expand details · 50+ total projects across all industries
      </p>
    </div>
  )
}
