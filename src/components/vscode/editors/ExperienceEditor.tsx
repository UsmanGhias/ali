'use client'

import React from 'react'

interface Job {
  company: string
  role: string
  period: string
  location: string
  type: string
  current?: boolean
  color: string
  icon: string
  achievements: string[]
  stack: string[]
}

const jobs: Job[] = [
  {
    company: 'Partsnord Europe AB',
    role: 'Senior AI/ML Engineer',
    period: 'Oct 2025 — Present',
    location: 'Europe (Remote)',
    type: 'Full-time',
    current: true,
    color: '#4ec9b0',
    icon: '🏢',
    achievements: [
      'Led AI initiatives for inventory optimization',
      'Developed ML pipelines for demand planning',
      'Established ML best practices & monitoring',
    ],
    stack: ['Python', 'PyTorch', 'PostgreSQL', 'FastAPI', 'MLOps'],
  },
  {
    company: 'TechSolutions',
    role: 'Chief Executive Officer',
    period: 'Apr 2025 — Present',
    location: 'Pakistan (On-site)',
    type: 'Full-time',
    current: true,
    color: '#569cd6',
    icon: '👔',
    achievements: [
      'Led AI project delivery for global clients',
      'Developed healthcare analytics platform',
      'Multi-platform solutions for healthcare teams',
    ],
    stack: ['Python', 'AI Strategy', 'Healthcare Analytics'],
  },
  {
    company: 'Dispo Genius',
    role: 'AI Researcher',
    period: 'May 2025 — Jun 2025',
    location: 'United States (Remote)',
    type: 'Contract',
    color: '#c586c0',
    icon: '🏠',
    achievements: [
      'AI services for real estate applications',
      '30% increase in client engagement',
    ],
    stack: ['Python', 'AI/ML', 'FastAPI', 'Real Estate Tech'],
  },
  {
    company: 'Upwork (Freelance)',
    role: 'AI/ML Engineer',
    period: 'May 2024 — Present',
    location: 'Pakistan (Remote)',
    type: 'Freelance',
    current: true,
    color: '#3fb950',
    icon: '⭐',
    achievements: [
      '50+ AI/ML projects with 5-star ratings',
      '100% client satisfaction on all deliverables',
      '15% faster delivery than industry average',
    ],
    stack: ['Python', 'ML', 'MLOps', 'Data Pipelines'],
  },
]

export function ExperienceEditor() {
  return (
    <div className="p-6 space-y-8" style={{ color: '#d4d4d4' }}>

      {/* ── Timeline ── */}
      <div>
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-5" style={{ color: '#858585' }}>
          Professional Experience
        </h2>
        <div className="relative">
          {/* vertical line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(180deg, #007acc, #3e3e42)' }}
          />
          <div className="space-y-5">
            {jobs.map((job, i) => (
              <div key={i} className="flex gap-5 relative">
                {/* dot */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 z-10 mt-1"
                  style={{
                    background: `${job.color}22`,
                    border: `2px solid ${job.color}`,
                    boxShadow: job.current ? `0 0 12px ${job.color}55` : 'none',
                  }}
                >
                  {job.icon}
                </div>
                {/* card */}
                <div
                  className="flex-1 rounded-xl p-4 transition-all hover:border-opacity-80"
                  style={{ background: '#252526', border: `1px solid ${job.current ? job.color + '55' : '#3e3e42'}` }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm" style={{ color: job.color }}>{job.company}</span>
                        {job.current && (
                          <span
                            className="text-xs px-1.5 py-0.5 rounded"
                            style={{ background: `${job.color}22`, color: job.color, border: `1px solid ${job.color}44` }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-sm mt-0.5" style={{ color: '#d4d4d4' }}>{job.role}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs" style={{ color: '#858585' }}>{job.period}</div>
                      <div className="text-xs mt-0.5" style={{ color: '#6c6c6c' }}>{job.location}</div>
                      <span
                        className="text-xs px-1.5 py-0.5 rounded mt-1 inline-block"
                        style={{ background: '#2d2d2d', color: '#858585', border: '1px solid #3e3e42' }}
                      >
                        {job.type}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1">
                    {job.achievements.map((a, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs" style={{ color: '#cccccc' }}>
                        <span style={{ color: '#007acc', marginTop: '1px' }}>▸</span>
                        {a}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {job.stack.map(t => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded"
                        style={{ background: `${job.color}11`, color: job.color, border: `1px solid ${job.color}33` }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Education ── */}
      <div>
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-4" style={{ color: '#858585' }}>
          Education
        </h2>
        <div
          className="flex items-center gap-4 p-4 rounded-xl"
          style={{ background: '#252526', border: '1px solid #3e3e42' }}
        >
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: 'rgba(0,122,204,0.12)', border: '1px solid rgba(0,122,204,0.3)' }}
          >
            🎓
          </div>
          <div className="flex-1">
            <div className="font-semibold text-sm" style={{ color: '#d4d4d4' }}>BS Software Engineering</div>
            <div className="text-xs mt-0.5" style={{ color: '#569cd6' }}>PUCIT — Punjab University College of IT</div>
            <div className="flex gap-3 mt-1">
              <span className="text-xs" style={{ color: '#858585' }}>Graduate 2023</span>
              <span
                className="text-xs px-1.5 py-0.5 rounded"
                style={{ background: 'rgba(220,188,68,0.12)', color: '#dcdcaa', border: '1px solid rgba(220,188,68,0.3)' }}
              >
                GPA 3.8 / 4.0
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
