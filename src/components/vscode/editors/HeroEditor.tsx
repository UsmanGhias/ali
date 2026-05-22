'use client'

import React from 'react'
import Image from 'next/image'
import { Briefcase, Users, Clock, Award, MapPin, Mail, Linkedin, Github } from 'lucide-react'
import { SiUpwork } from 'react-icons/si'

const stats = [
  { value: '50+', label: 'Projects Completed', Icon: Briefcase, color: '#4ec9b0' },
  { value: '22',  label: 'Happy Clients',       Icon: Users,    color: '#569cd6' },
  { value: '3+',  label: 'Years Experience',    Icon: Clock,    color: '#c586c0' },
  { value: '100%',label: 'Job Success Rate',    Icon: Award,    color: '#dcdcaa' },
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
        <div className="relative flex-shrink-0">
          <div
            className="w-24 h-24 rounded-full overflow-hidden flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #007acc22 0%, #4ec9b022 100%)',
              boxShadow: '0 0 24px rgba(0,122,204,0.3)',
              border: '2px solid rgba(0,122,204,0.4)',
            }}
          >
            <Image
              src="/images/ali-raza.png"
              alt="Ali Raza"
              width={96}
              height={96}
              className="w-full h-full object-contain"
            />
          </div>
          <span
            className="absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-[#1e1e1e]"
            style={{ background: '#3fb950' }}
            title="Available"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold" style={{ color: '#4ec9b0' }}>Ali Raza</h1>
          <p className="text-lg mt-1" style={{ color: '#569cd6' }}>Senior AI/ML Engineer</p>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm" style={{ color: '#858585' }}>
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              Pakistan 🇵🇰
            </span>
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
        {stats.map(s => {
          const { Icon } = s
          return (
            <div
              key={s.label}
              className="rounded-lg p-4 text-center transition-transform hover:scale-105 cursor-default"
              style={{ background: '#252526', border: `1px solid ${s.color}33` }}
            >
              <div className="flex justify-center mb-2">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: `${s.color}18`, border: `1px solid ${s.color}44` }}
                >
                  <Icon size={20} color={s.color} />
                </div>
              </div>
              <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs mt-1" style={{ color: '#858585' }}>{s.label}</div>
            </div>
          )
        })}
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
            <Mail size={15} /> Email Me
          </a>
          <a
            href="https://upwork.com/fl/ali-raza-ml"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
            style={{ background: 'rgba(20,133,65,0.2)', color: '#3fb950', border: '1px solid rgba(20,133,65,0.4)' }}
          >
            <SiUpwork size={15} /> Upwork
          </a>
          <a
            href="https://linkedin.com/in/ali-raza"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
            style={{ background: 'rgba(10,102,194,0.2)', color: '#569cd6', border: '1px solid rgba(10,102,194,0.4)' }}
          >
            <Linkedin size={15} /> LinkedIn
          </a>
          <a
            href="https://github.com/aliraza"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-80"
            style={{ background: 'rgba(255,255,255,0.06)', color: '#cccccc', border: '1px solid #3e3e42' }}
          >
            <Github size={15} /> GitHub
          </a>
        </div>
      </div>

    </div>
  )
}

