'use client'

import React from 'react'
import { User, MapPin, CheckCircle2, Star, GraduationCap } from 'lucide-react'

const bio = [
  'End-to-end ML system builder & deployer with 3+ years of hands-on experience.',
  'Production AI deployment specialist — from research to scalable cloud infrastructure.',
  'Data pipeline architect & MLOps practitioner serving global clients via Upwork.',
  'Experienced in NLP, Computer Vision, and Large Language Models.',
]

const interests = [
  'Machine Learning Research',
  'Open Source Contributions',
  'AI for Healthcare & Real Estate',
  'Autonomous & Intelligent Systems',
]

export function AboutEditor() {
  return (
    <div className="p-6 space-y-7" style={{ color: '#d4d4d4' }}>

      {/* ── Profile Card ── */}
      <div
        className="flex flex-col md:flex-row gap-6 p-5 rounded-xl"
        style={{ background: '#252526', border: '1px solid #3e3e42' }}
      >
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0 self-center"
          style={{ background: 'linear-gradient(135deg, #007acc 0%, #4ec9b0 100%)', boxShadow: '0 0 20px rgba(0,122,204,0.35)' }}
        >
          <User size={40} color="#fff" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold" style={{ color: '#4ec9b0' }}>Ali Raza</h2>
          <p className="text-sm mb-2" style={{ color: '#569cd6' }}>Senior AI/ML Engineer</p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded" style={{ background: 'rgba(0,122,204,0.12)', color: '#9cdcfe', border: '1px solid rgba(0,122,204,0.3)' }}>
              <MapPin size={11} /> Pakistan 🇵🇰
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded" style={{ background: 'rgba(63,185,80,0.12)', color: '#3fb950', border: '1px solid rgba(63,185,80,0.3)' }}>
              <CheckCircle2 size={11} /> Available for Projects
            </span>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded" style={{ background: 'rgba(220,188,68,0.12)', color: '#dcdcaa', border: '1px solid rgba(220,188,68,0.3)' }}>
              <Star size={11} /> Top Rated · 100% JSS
            </span>
          </div>
        </div>
      </div>

      {/* ── Bio ── */}
      <div>
        <h3 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#858585' }}>About Me</h3>
        <ul className="space-y-2">
          {bio.map((line, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
              <span style={{ color: '#007acc', marginTop: '2px' }}>▸</span>
              <span style={{ color: '#cccccc' }}>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Education ── */}
      <div>
        <h3 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#858585' }}>Education</h3>
        <div
          className="flex items-center gap-4 p-4 rounded-lg"
          style={{ background: '#252526', border: '1px solid #3e3e42' }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(0,122,204,0.15)', border: '1px solid rgba(0,122,204,0.3)' }}
          >
            <GraduationCap size={20} color="#569cd6" />
          </div>
          <div>
            <div className="font-semibold text-sm" style={{ color: '#d4d4d4' }}>BS Software Engineering</div>
            <div className="text-xs mt-0.5" style={{ color: '#569cd6' }}>PUCIT — Punjab University College of IT</div>
            <div className="text-xs mt-0.5" style={{ color: '#858585' }}>Graduate 2023 · GPA 3.8 / 4.0</div>
          </div>
        </div>
      </div>

      {/* ── Languages ── */}
      <div>
        <h3 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#858585' }}>Languages</h3>
        <div className="flex gap-3">
          {['Urdu 🇵🇰', 'English 🇺🇸'].map(lang => (
            <span
              key={lang}
              className="px-3 py-1 rounded-full text-sm"
              style={{ background: '#2d2d2d', border: '1px solid #3e3e42', color: '#cccccc' }}
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* ── Interests ── */}
      <div>
        <h3 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#858585' }}>Interests</h3>
        <div className="flex flex-wrap gap-2">
          {interests.map(item => (
            <span
              key={item}
              className="px-3 py-1 rounded-full text-sm transition-colors hover:border-[#4ec9b0] cursor-default"
              style={{ background: 'rgba(78,201,176,0.08)', border: '1px solid rgba(78,201,176,0.25)', color: '#4ec9b0' }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

    </div>
  )
}
