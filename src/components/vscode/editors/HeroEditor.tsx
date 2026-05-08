'use client'

import React from 'react'

const stats = [
  { value: '50+', label: 'Projects Completed', icon: '🚀' },
  { value: '22',  label: 'Happy Clients',       icon: '🤝' },
  { value: '3+',  label: 'Years Experience',    icon: '📅' },
  { value: '100%',label: 'Job Success Rate',    icon: '⭐' },
]

const specializations = [
  'Machine Learning',
  'Deep Learning',
  'Natural Language Processing',
  'Computer Vision',
  'MLOps & Production Systems',
  'Generative AI & LLMs',
]

export function HeroEditor() {
  return (
    <div className="p-6 space-y-8" style={{ color: '#d4d4d4' }}>

      {/* ── Identity ── */}
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-3xl flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #007acc 0%, #4ec9b0 100%)', boxShadow: '0 0 24px rgba(0,122,204,0.4)' }}
        >
          👨‍💻
        </div>
        <div>
          <h1 className="text-3xl font-bold" style={{ color: '#4ec9b0' }}>Ali Raza</h1>
          <p className="text-lg mt-1" style={{ color: '#569cd6' }}>Senior AI/ML Engineer</p>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm" style={{ color: '#858585' }}>
            <span>📍 Pakistan 🇵🇰</span>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-semibold"
              style={{ background: 'rgba(63,185,80,0.15)', color: '#3fb950', border: '1px solid rgba(63,185,80,0.4)' }}
            >
              ● Available for projects
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed max-w-xl" style={{ color: '#cccccc' }}>
            Senior AI/ML engineer focused on end-to-end model development, deployment, and intelligent
            automation. Building production-grade ML systems that create real business value for global clients.
          </p>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map(s => (
          <div
            key={s.label}
            className="rounded-lg p-4 text-center transition-transform hover:scale-105 cursor-default"
            style={{ background: '#252526', border: '1px solid #3e3e42' }}
          >
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-bold" style={{ color: '#4ec9b0' }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color: '#858585' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Specializations ── */}
      <div>
        <h2 className="text-xs uppercase tracking-widest mb-3 font-semibold" style={{ color: '#858585' }}>
          Core Specializations
        </h2>
        <div className="flex flex-wrap gap-2">
          {specializations.map(s => (
            <span
              key={s}
              className="px-3 py-1 rounded-full text-sm transition-colors hover:border-[#4ec9b0] cursor-default"
              style={{ background: 'rgba(0,122,204,0.1)', border: '1px solid rgba(0,122,204,0.35)', color: '#9cdcfe' }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* ── Contact Buttons ── */}
      <div>
        <h2 className="text-xs uppercase tracking-widest mb-3 font-semibold" style={{ color: '#858585' }}>
          Get In Touch
        </h2>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:ali.raza@gmail.com"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
            style={{ background: '#007acc', color: '#fff' }}
          >
            📧 Email Me
          </a>
          <a
            href="https://upwork.com/fl/ali-raza-ml"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
            style={{ background: 'rgba(20,133,65,0.2)', color: '#3fb950', border: '1px solid rgba(20,133,65,0.4)' }}
          >
            💼 Upwork
          </a>
          <a
            href="https://linkedin.com/in/ali-raza"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
            style={{ background: 'rgba(10,102,194,0.2)', color: '#569cd6', border: '1px solid rgba(10,102,194,0.4)' }}
          >
            🔗 LinkedIn
          </a>
          <a
            href="https://github.com/aliraza"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
            style={{ background: 'rgba(255,255,255,0.06)', color: '#cccccc', border: '1px solid #3e3e42' }}
          >
            🐱 GitHub
          </a>
        </div>
      </div>

    </div>
  )
}
