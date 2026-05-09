'use client'

import React from 'react'
import { Building2, Briefcase, Home, Star, GraduationCap, MapPin, Calendar, Award, BookOpen, Trophy } from 'lucide-react'
import { SiUpwork } from 'react-icons/si'
import type { LucideIcon } from 'lucide-react'
import type { IconType } from 'react-icons'

interface Job {
  company: string
  role: string
  period: string
  location: string
  type: string
  current?: boolean
  color: string
  Icon: LucideIcon | IconType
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
    Icon: Building2,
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
    Icon: Briefcase,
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
    Icon: Home,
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
    Icon: SiUpwork,
    achievements: [
      '50+ AI/ML projects with 5-star ratings',
      '100% client satisfaction on all deliverables',
      '15% faster delivery than industry average',
    ],
    stack: ['Python', 'ML', 'MLOps', 'Data Pipelines'],
  },
]

const educationCourses = [
  'Data Structures & Algorithms',
  'Machine Learning',
  'Database Systems',
  'Software Engineering',
  'Data Science',
  'Computer Networks',
]

const educationAchievements = [
  { Icon: Trophy,   text: 'Final Year Project: ICE AGE — Automated Deep Learning Framework for Glacier Monitoring', color: '#dcdcaa' },
  { Icon: Award,    text: 'Teaching Assistant for multiple courses across departments', color: '#4ec9b0' },
  { Icon: Star,     text: 'Active member of programming societies & multiple hackathons', color: '#569cd6' },
  { Icon: BookOpen, text: 'Maintained strong academic standing throughout the degree', color: '#c586c0' },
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
            {jobs.map((job, i) => {
              const { Icon } = job
              return (
                <div key={i} className="flex gap-5 relative">
                  {/* dot */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 mt-1"
                    style={{
                      background: `${job.color}22`,
                      border: `2px solid ${job.color}`,
                      boxShadow: job.current ? `0 0 12px ${job.color}55` : 'none',
                    }}
                  >
                    <Icon size={18} color={job.color} />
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
                        <div className="flex items-center gap-1 text-xs justify-end" style={{ color: '#858585' }}>
                          <Calendar size={10} />{job.period}
                        </div>
                        <div className="flex items-center gap-1 text-xs mt-0.5 justify-end" style={{ color: '#6c6c6c' }}>
                          <MapPin size={10} />{job.location}
                        </div>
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
              )
            })}
          </div>
        </div>
      </div>

      {/* ── Education ── */}
      <div>
        <h2 className="text-xs uppercase tracking-widest font-semibold mb-5" style={{ color: '#858585' }}>
          Education
        </h2>

        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: '#252526', border: '1px solid rgba(0,122,204,0.35)' }}
        >
          {/* Header banner */}
          <div
            className="px-6 py-5 flex items-center gap-5"
            style={{ background: 'linear-gradient(135deg, rgba(0,122,204,0.18) 0%, rgba(78,201,176,0.10) 100%)', borderBottom: '1px solid rgba(0,122,204,0.25)' }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(0,122,204,0.2)', border: '2px solid rgba(0,122,204,0.5)', boxShadow: '0 0 20px rgba(0,122,204,0.3)' }}
            >
              <GraduationCap size={32} color="#007acc" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold" style={{ color: '#d4d4d4' }}>Bachelor of Science</h3>
              <p className="text-base font-semibold mt-0.5" style={{ color: '#4ec9b0' }}>Software Engineering</p>
              <p className="text-sm mt-0.5" style={{ color: '#569cd6' }}>Punjab University College of Information Technology (PUCIT)</p>
            </div>
            <div className="hidden sm:flex flex-col items-end gap-2">
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                style={{ background: 'rgba(220,188,68,0.15)', border: '1px solid rgba(220,188,68,0.4)' }}
              >
                <Award size={14} color="#dcdcaa" />
                <span className="text-sm font-bold" style={{ color: '#dcdcaa' }}>GPA 3.8 / 4.0</span>
              </div>
              <div
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg"
                style={{ background: 'rgba(78,201,176,0.1)', border: '1px solid rgba(78,201,176,0.3)' }}
              >
                <Calendar size={12} color="#4ec9b0" />
                <span className="text-xs" style={{ color: '#4ec9b0' }}>2019 — 2023</span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5">
            {/* Mobile GPA badge */}
            <div className="flex sm:hidden gap-2">
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                style={{ background: 'rgba(220,188,68,0.15)', border: '1px solid rgba(220,188,68,0.4)' }}
              >
                <Award size={14} color="#dcdcaa" />
                <span className="text-sm font-bold" style={{ color: '#dcdcaa' }}>GPA 3.8 / 4.0</span>
              </div>
              <div
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg"
                style={{ background: 'rgba(78,201,176,0.1)', border: '1px solid rgba(78,201,176,0.3)' }}
              >
                <Calendar size={12} color="#4ec9b0" />
                <span className="text-xs" style={{ color: '#4ec9b0' }}>2019 — 2023</span>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#858585' }}>
                Highlights &amp; Achievements
              </h4>
              <ul className="space-y-2.5">
                {educationAchievements.map((item, i) => {
                  const { Icon } = item
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: `${item.color}18`, border: `1px solid ${item.color}44` }}
                      >
                        <Icon size={14} color={item.color} />
                      </div>
                      <span className="text-sm leading-relaxed" style={{ color: '#cccccc' }}>{item.text}</span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Relevant Courses */}
            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#858585' }}>
                Relevant Courses
              </h4>
              <div className="flex flex-wrap gap-2">
                {educationCourses.map(course => (
                  <span
                    key={course}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
                    style={{ background: 'rgba(86,156,214,0.12)', border: '1px solid rgba(86,156,214,0.3)', color: '#9cdcfe' }}
                  >
                    <BookOpen size={10} />
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
