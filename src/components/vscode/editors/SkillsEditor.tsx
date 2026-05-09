'use client'

import React from 'react'
import { Code2, Database, Settings, Search } from 'lucide-react'
import { TbBrain, TbRobot, TbServer } from 'react-icons/tb'
import { SkillsBall } from '../SkillsBall'

const skillGroups = [
  {
    label: 'Programming Languages',
    Icon: Code2,
    color: '#569cd6',
    skills: [
      { name: 'Python',  level: 98 },
      { name: 'SQL',     level: 95 },
      { name: 'R',       level: 80 },
      { name: 'Bash',    level: 75 },
    ],
  },
  {
    label: 'ML Frameworks & Libraries',
    Icon: TbBrain,
    color: '#4ec9b0',
    skills: [
      { name: 'PyTorch',       level: 95 },
      { name: 'Scikit-learn',  level: 95 },
      { name: 'TensorFlow',    level: 85 },
      { name: 'Hugging Face',  level: 85 },
      { name: 'XGBoost',       level: 85 },
      { name: 'FastAPI',       level: 85 },
    ],
  },
  {
    label: 'Databases',
    Icon: Database,
    color: '#ce9178',
    skills: [
      { name: 'PostgreSQL',      level: 95 },
      { name: 'MongoDB',         level: 85 },
      { name: 'MySQL',           level: 85 },
      { name: 'Vector Databases', level: 80 },
    ],
  },
  {
    label: 'MLOps & DevOps',
    Icon: TbServer,
    color: '#dcdcaa',
    skills: [
      { name: 'Docker',     level: 85 },
      { name: 'MLflow',     level: 85 },
      { name: 'Airflow',    level: 85 },
      { name: 'AWS',        level: 85 },
      { name: 'Kubernetes', level: 80 },
      { name: 'Git',        level: 95 },
    ],
  },
  {
    label: 'AI Specializations',
    Icon: TbRobot,
    color: '#c586c0',
    skills: [
      { name: 'Machine Learning',  level: 98 },
      { name: 'Deep Learning',     level: 95 },
      { name: 'NLP',               level: 88 },
      { name: 'Computer Vision',   level: 88 },
      { name: 'LLMs / Gen AI',     level: 85 },
      { name: 'Feature Engineering', level: 95 },
    ],
  },
]

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs" style={{ color: '#cccccc' }}>{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: '#3e3e42' }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${level}%`, background: `linear-gradient(90deg, ${color}99, ${color})` }}
        />
      </div>
    </div>
  )
}

export function SkillsEditor() {
  return (
    <div className="p-6 space-y-8" style={{ color: '#d4d4d4' }}>

      {/* ── Interactive Skills Ball ── */}
      <div
        className="flex flex-col items-center py-6 rounded-xl"
        style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #1e1e1e 100%)', border: '1px solid #3e3e42' }}
      >
        <p className="text-xs mb-1" style={{ color: '#6a9955' }}>Interactive Skills Sphere — drag to rotate</p>
        <p className="text-xs mb-5" style={{ color: '#4e4e4e' }}>Mouse &amp; touch supported</p>
        <SkillsBall />
      </div>

      {/* ── Search Skills ── */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <Search size={14} color="#858585" />
        </div>
        <input
          type="text"
          placeholder="Filter skills..."
          className="w-full pl-9 pr-4 py-2 text-sm rounded-lg outline-none"
          style={{ background: '#3c3c3c', border: '1px solid #5a5a5a', color: '#cccccc', fontFamily: 'inherit' }}
          readOnly
        />
      </div>

      {/* ── Skill Bars ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map(group => {
          const { Icon } = group
          return (
            <div
              key={group.label}
              className="rounded-xl p-5"
              style={{ background: '#252526', border: '1px solid #3e3e42' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
                  style={{ background: `${group.color}18`, border: `1px solid ${group.color}44` }}
                >
                  <Icon size={16} color={group.color} />
                </div>
                <h3 className="text-sm font-semibold" style={{ color: group.color }}>{group.label}</h3>
              </div>
              {group.skills.map(skill => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} color={group.color} />
              ))}
            </div>
          )
        })}
      </div>

    </div>
  )
}
