'use client'

import React, { useState, useEffect, useRef } from 'react'
import { HeroEditor }       from './editors/HeroEditor'
import { AboutEditor }      from './editors/AboutEditor'
import { SkillsEditor }     from './editors/SkillsEditor'
import { ExperienceEditor } from './editors/ExperienceEditor'
import { ProjectsEditor }   from './editors/ProjectsEditor'
import { ContactEditor }    from './editors/ContactEditor'
import { PortfolioChatBot } from '../PortfolioChatBot'

type FileId     = 'hero' | 'about' | 'skills' | 'experience' | 'projects' | 'contact'
type ActivityId = 'explorer' | 'search' | 'git' | 'run' | 'ext'

interface VSFile {
  id: FileId
  name: string
  ext: 'tsx' | 'ts'
  icon: string
  lines: number
}

const FILES: VSFile[] = [
  { id: 'hero',       name: 'hero.tsx',       ext: 'tsx', icon: '#3178c6', lines: 59 },
  { id: 'about',      name: 'about.tsx',       ext: 'tsx', icon: '#3178c6', lines: 54 },
  { id: 'skills',     name: 'skills.ts',       ext: 'ts',  icon: '#3178c6', lines: 60 },
  { id: 'experience', name: 'experience.ts',   ext: 'ts',  icon: '#3178c6', lines: 84 },
  { id: 'projects',   name: 'projects.tsx',    ext: 'tsx', icon: '#3178c6', lines: 72 },
  { id: 'contact',    name: 'contact.tsx',     ext: 'tsx', icon: '#3178c6', lines: 53 },
]

const SEARCH_INDEX: Record<FileId, { line: string; lineNo: number }[]> = {
  hero: [
    { line: 'name: "Ali Raza"', lineNo: 15 },
    { line: 'role: "Senior AI/ML Engineer"', lineNo: 16 },
    { line: 'location: "Pakistan"', lineNo: 17 },
    { line: 'projectsCompleted: 50', lineNo: 22 },
    { line: 'happyClients: 22', lineNo: 23 },
    { line: 'yearsExperience: 3', lineNo: 24 },
    { line: 'email: "ali.raza@gmail.com"', lineNo: 39 },
    { line: 'upwork: "upwork.com/fl/ali-raza-ml"', lineNo: 41 },
    { line: '"Machine Learning"', lineNo: 30 },
    { line: '"Generative AI & LLMs"', lineNo: 35 },
  ],
  about: [
    { line: 'fullName: "Ali Raza"', lineNo: 23 },
    { line: 'degree: "BS Software Engineering"', lineNo: 27 },
    { line: 'institution: "PUCIT"', lineNo: 28 },
    { line: 'upworkRating: "Top Rated 100% Job Success"', lineNo: 43 },
    { line: '"Machine Learning Research"', lineNo: 46 },
    { line: '"AI for Healthcare & Real Estate"', lineNo: 48 },
  ],
  skills: [
    { line: 'name: "Python", level: "expert"', lineNo: 14 },
    { line: 'name: "PyTorch", level: "expert"', lineNo: 22 },
    { line: 'name: "TensorFlow", level: "advanced"', lineNo: 23 },
    { line: 'name: "PostgreSQL", level: "expert"', lineNo: 32 },
    { line: 'name: "Docker", level: "advanced"', lineNo: 40 },
    { line: 'name: "MLflow", level: "advanced"', lineNo: 41 },
    { line: 'name: "AWS", level: "advanced"', lineNo: 44 },
    { line: 'name: "Hugging Face", level: "advanced"', lineNo: 25 },
  ],
  experience: [
    { line: 'company: "Partsnord Europe AB"', lineNo: 17 },
    { line: 'role: "Senior AI/ML Engineer"', lineNo: 18 },
    { line: 'company: "TechSolutions", role: "CEO"', lineNo: 32 },
    { line: 'company: "Upwork (Freelance)"', lineNo: 46 },
    { line: '"50+ AI/ML projects with 5-star ratings"', lineNo: 51 },
    { line: 'gpa: 3.8', lineNo: 80 },
  ],
  projects: [
    { line: '"Healthcare Predictive Analytics Platform"', lineNo: 16 },
    { line: '"Real Estate AI Lead Intelligence System"', lineNo: 31 },
    { line: '"Inventory Demand Forecasting Automotive"', lineNo: 41 },
    { line: '"NLP Text Classification Pipeline"', lineNo: 50 },
    { line: '"Computer Vision Quality Inspector"', lineNo: 59 },
    { line: 'accuracy: "94.2%"', lineNo: 53 },
  ],
  contact: [
    { line: 'email: "ali.raza@gmail.com"', lineNo: 14 },
    { line: 'phone: "+92 312 6912440"', lineNo: 15 },
    { line: 'linkedin: "linkedin.com/in/ali-raza"', lineNo: 21 },
    { line: 'github: "github.com/aliraza"', lineNo: 20 },
    { line: 'availability: "Open to new projects"', lineNo: 27 },
    { line: 'timezone: "PKT (UTC+5)"', lineNo: 29 },
  ],
}

function FileIcon({ ext, color }: { ext: string; color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="14" height="14" rx="2" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1" />
      <text x="2" y="12" fill={color} fontSize="7" fontWeight="bold" fontFamily="monospace">
        {ext.toUpperCase()}
      </text>
    </svg>
  )
}

function ExplorerIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
    </svg>
  )
}

function SearchIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
    </svg>
  )
}

function GitIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M22.14 11.4L12.6 1.86a1.45 1.45 0 0 0-2.05 0L8.4 4l2.57 2.57a1.72 1.72 0 0 1 2.17 2.19l2.47 2.47a1.72 1.72 0 1 1-1.03.95L12.1 9.77v5.8a1.72 1.72 0 1 1-1.42-.06V9.7a1.72 1.72 0 0 1-.93-2.26L7.2 4.9 1.86 10.25a1.45 1.45 0 0 0 0 2.05l9.54 9.54a1.45 1.45 0 0 0 2.05 0l8.69-8.69a1.45 1.45 0 0 0 0-2.05z" />
    </svg>
  )
}

function RunDebugIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-2 14.5v-9l6 4.5z" />
    </svg>
  )
}

function ExtIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z" />
    </svg>
  )
}

function AccountIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
    </svg>
  )
}

function SettingsIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
    </svg>
  )
}

function PortfolioHeader() {
  return (
    <div
      style={{
        height: '52px',
        background: 'linear-gradient(90deg, #0a0a0f 0%, #0d1117 20%, #1a1a2e 50%, #0d1117 80%, #0a0a0f 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(0,122,204,0.25)',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '100%',
          background: 'radial-gradient(ellipse at center, rgba(0,122,204,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        className="shimmer-text"
        style={{
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
          fontWeight: 700,
          fontSize: '20px',
          letterSpacing: '8px',
          textTransform: 'uppercase',
          position: 'relative',
        }}
      >
        {'⬡  ALI RAZA  ⬡'}
      </div>
      <div
        style={{
          fontFamily: 'monospace',
          fontSize: '10px',
          color: '#6a9955',
          letterSpacing: '3px',
          marginTop: '2px',
          position: 'relative',
        }}
      >
        {'// Senior AI/ML Engineer · Pakistan'}
      </div>
    </div>
  )
}

interface ExplorerProps {
  activeFile: FileId
  openFiles: FileId[]
  explorerOpen: boolean
  outlineOpen: boolean
  setExplorerOpen: (v: boolean) => void
  setOutlineOpen: (v: boolean) => void
  openFile: (id: FileId) => void
  closeFile: (id: FileId, e: React.MouseEvent) => void
  outlineMap: Record<FileId, string[]>
}

function ExplorerSidebar({
  activeFile, openFiles, explorerOpen, outlineOpen,
  setExplorerOpen, setOutlineOpen, openFile, closeFile, outlineMap,
}: ExplorerProps) {
  return (
    <div className="overflow-y-auto flex-1 vscode-scrollbar">
      <div className="mb-1">
        <button
          className="w-full flex items-center gap-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider hover:bg-white/5 transition-colors"
          style={{ color: '#bbbbbb' }}
        >
          <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M5 4l6 4-6 4V4z" /></svg>
          Open Editors
        </button>
        <div className="ml-2">
          {openFiles.map(fid => {
            const f = FILES.find(x => x.id === fid)!
            return (
              <button
                key={fid}
                className="w-full flex items-center justify-between px-4 py-0.5 text-[13px] group rounded-sm transition-colors"
                style={{
                  background: activeFile === fid ? '#37373d' : 'transparent',
                  color: activeFile === fid ? '#ffffff' : '#9d9d9d',
                }}
                onClick={() => openFile(fid)}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileIcon ext={f.ext} color={f.icon} />
                  <span className="truncate">{f.name}</span>
                </div>
                <span
                  className="opacity-0 group-hover:opacity-100 flex-shrink-0 w-4 h-4 flex items-center justify-center rounded hover:bg-white/20 transition-opacity"
                  onClick={e => closeFile(fid, e)}
                  style={{ fontSize: '12px' }}
                >
                  ×
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mb-1">
        <button
          className="w-full flex items-center gap-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider hover:bg-white/5 transition-colors"
          style={{ color: '#bbbbbb' }}
          onClick={() => setExplorerOpen(!explorerOpen)}
        >
          <svg
            width="10" height="10" viewBox="0 0 16 16" fill="currentColor"
            style={{ transform: explorerOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }}
          >
            <path d="M5 4l6 4-6 4V4z" />
          </svg>
          Portfolio
        </button>
        {explorerOpen && (
          <div className="ml-2">
            <div className="flex items-center gap-1 px-2 py-0.5" style={{ color: '#e8c07d' }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M1.5 14h13l.5-.5V5l-.5-.5H7.71l-.86-.85L6.5 3.5h-5l-.5.5v10l.5.5z" fill="#dcb67a" />
              </svg>
              <span className="text-[13px]">src</span>
            </div>
            {FILES.map(f => (
              <button
                key={f.id}
                className="w-full flex items-center gap-2 pl-6 pr-2 py-0.5 text-[13px] rounded-sm transition-colors"
                style={{
                  background: activeFile === f.id ? '#37373d' : 'transparent',
                  color: activeFile === f.id ? '#ffffff' : '#cccccc',
                }}
                onClick={() => openFile(f.id)}
              >
                <FileIcon ext={f.ext} color={f.icon} />
                <span>{f.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mb-1">
        <button
          className="w-full flex items-center gap-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider hover:bg-white/5 transition-colors"
          style={{ color: '#bbbbbb' }}
          onClick={() => setOutlineOpen(!outlineOpen)}
        >
          <svg
            width="10" height="10" viewBox="0 0 16 16" fill="currentColor"
            style={{ transform: outlineOpen ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }}
          >
            <path d="M5 4l6 4-6 4V4z" />
          </svg>
          Outline
        </button>
        {outlineOpen && (
          <div className="ml-4">
            {(outlineMap[activeFile] ?? []).map((symbol, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-2 py-0.5 text-[12px] hover:bg-white/5 rounded-sm cursor-pointer"
                style={{ color: '#cccccc' }}
              >
                <span style={{ color: '#75beff', fontSize: '10px' }}>⬡</span>
                {symbol}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mb-1">
        <button
          className="w-full flex items-center gap-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider hover:bg-white/5 transition-colors"
          style={{ color: '#bbbbbb' }}
        >
          <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M5 4l6 4-6 4V4z" /></svg>
          Timeline
        </button>
        <div className="ml-4 px-2 py-1 text-[11px]" style={{ color: '#6c6c6c' }}>
          Local History • {new Date().toLocaleDateString()}
        </div>
      </div>
    </div>
  )
}

function SearchSidebar({ openFile }: { openFile: (id: FileId) => void }) {
  const [query, setQuery] = useState('')

  type Result = { fileId: FileId; line: string; lineNo: number }
  const results: Result[] = query.length > 1
    ? (Object.entries(SEARCH_INDEX) as [FileId, { line: string; lineNo: number }[]][])
        .flatMap(([fileId, items]) =>
          items
            .filter(i => i.line.toLowerCase().includes(query.toLowerCase()))
            .map(i => ({ fileId, line: i.line, lineNo: i.lineNo }))
        )
    : []

  const highlightMatch = (text: string, q: string) => {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'))
    return parts.map((part, j) =>
      part.toLowerCase() === q.toLowerCase()
        ? <mark key={j} style={{ background: '#613315', color: '#f48771', borderRadius: '2px' }}>{part}</mark>
        : <span key={j}>{part}</span>
    )
  }

  return (
    <div className="flex flex-col overflow-hidden flex-1">
      <div className="p-2 flex-shrink-0">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search"
          autoFocus
          className="w-full px-2 py-1 text-[13px] rounded outline-none"
          style={{
            background: '#3c3c3c',
            border: '1px solid #5a5a5a',
            color: '#cccccc',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        />
        <div className="text-[10px] mt-1 px-1" style={{ color: '#6c6c6c' }}>
          {query.length > 1
            ? `${results.length} result${results.length !== 1 ? 's' : ''}`
            : 'Type to search across all files'}
        </div>
      </div>
      <div className="overflow-y-auto flex-1 vscode-scrollbar">
        {results.map((r, i) => {
          const f = FILES.find(x => x.id === r.fileId)!
          return (
            <button
              key={i}
              className="w-full flex flex-col px-3 py-1.5 hover:bg-white/5 text-left transition-colors"
              onClick={() => openFile(r.fileId)}
            >
              <div className="flex items-center gap-1 mb-0.5">
                <FileIcon ext={f.ext} color={f.icon} />
                <span style={{ color: '#858585', fontSize: '11px' }}>{f.name}</span>
                <span style={{ color: '#4e4e4e', fontSize: '10px', marginLeft: '4px' }}>:{r.lineNo}</span>
              </div>
              <span className="text-[12px] font-mono pl-4 truncate w-full text-left" style={{ color: '#cccccc' }}>
                {highlightMatch(r.line, query)}
              </span>
            </button>
          )
        })}
        {query.length > 1 && results.length === 0 && (
          <div className="px-4 py-3 text-[12px]" style={{ color: '#6c6c6c' }}>
            No results for &ldquo;{query}&rdquo;
          </div>
        )}
      </div>
    </div>
  )
}

function SourceControlSidebar() {
  const [commitMsg, setCommitMsg] = useState('')
  const [committed, setCommitted] = useState(false)

  const handleCommit = () => {
    if (!commitMsg.trim()) return
    setCommitted(true)
    setCommitMsg('')
    setTimeout(() => setCommitted(false), 3000)
  }

  const recentCommits = [
    { hash: 'a3f9e12', msg: 'feat: add 3D skills ball component', time: 'just now' },
    { hash: 'b7c2d45', msg: 'refactor: enhance VS Code UI panels', time: '2 min ago' },
    { hash: 'c1a8f67', msg: 'style: improve portfolio header design', time: '5 min ago' },
    { hash: 'd4e5b89', msg: 'feat: add functional activity bar panels', time: '10 min ago' },
    { hash: 'e9f0c23', msg: 'init: VS Code portfolio layout', time: '1 day ago' },
  ]

  return (
    <div className="flex flex-col overflow-hidden flex-1 text-[13px]">
      <div className="p-2 flex-shrink-0" style={{ borderBottom: '1px solid #3e3e42' }}>
        <input
          value={commitMsg}
          onChange={e => setCommitMsg(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleCommit() }}
          placeholder="Message (Enter to commit)"
          className="w-full px-2 py-1 text-[12px] rounded outline-none mb-1.5"
          style={{ background: '#3c3c3c', border: '1px solid #5a5a5a', color: '#cccccc', fontFamily: 'monospace' }}
        />
        <button
          onClick={handleCommit}
          className="w-full py-0.5 text-[12px] rounded transition-colors"
          style={{ background: committed ? '#2ea043' : '#007acc', color: '#fff' }}
        >
          {committed ? '✓ Committed to main' : '↑ Commit to main'}
        </button>
      </div>
      <div className="overflow-y-auto flex-1 vscode-scrollbar">
        <div className="px-2 py-1">
          <div className="flex items-center gap-1 text-[11px] mb-1 uppercase tracking-wider" style={{ color: '#bbbbbb' }}>
            <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M5 4l6 4-6 4V4z" /></svg>
            Changes ({FILES.length})
          </div>
          {FILES.map(f => (
            <div key={f.id} className="flex items-center justify-between pl-4 pr-2 py-0.5 hover:bg-white/5 rounded-sm cursor-default">
              <div className="flex items-center gap-2">
                <FileIcon ext={f.ext} color={f.icon} />
                <span style={{ color: '#cccccc', fontSize: '12px' }}>{f.name}</span>
              </div>
              <span style={{ color: '#73c991', fontSize: '11px', fontFamily: 'monospace' }}>M</span>
            </div>
          ))}
        </div>
        <div className="px-2 py-1 mt-2">
          <div className="text-[11px] uppercase tracking-wider mb-1 px-2" style={{ color: '#bbbbbb' }}>
            Recent Commits
          </div>
          {recentCommits.map((c, i) => (
            <div key={i} className="pl-4 pr-2 py-1.5 hover:bg-white/5 rounded-sm cursor-default">
              <div className="flex items-center gap-2">
                <span style={{ color: '#569cd6', fontSize: '10px', fontFamily: 'monospace' }}>{c.hash}</span>
                <span style={{ color: '#6c6c6c', fontSize: '10px' }}>{c.time}</span>
              </div>
              <div style={{ color: '#cccccc', fontSize: '12px', marginTop: '1px' }}>{c.msg}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function RunDebugSidebar() {
  const [running, setRunning] = useState(false)
  const [output, setOutput] = useState<string[]>([])

  const handleRun = () => {
    if (running) return
    setRunning(true)
    setOutput([])
    const lines = [
      '▶ Starting Next.js development server...',
      '✓ Compiled successfully',
      '✓ Ready on http://localhost:3000',
      '✓ Portfolio loaded: hero.tsx',
      '✓ SkillsBall initialized',
      '✓ All 6 modules loaded',
      '⚡ Build time: 1.24s',
    ]
    lines.forEach((line, i) => {
      setTimeout(() => {
        setOutput(prev => [...prev, line])
        if (i === lines.length - 1) setRunning(false)
      }, i * 350)
    })
  }

  const configs = [
    { name: 'Launch Dev Server', env: 'Next.js', color: '#4ec9b0' },
    { name: 'Build Production',  env: 'Node.js', color: '#569cd6' },
    { name: 'Debug API Routes',  env: 'Node.js', color: '#c586c0' },
    { name: 'Run Unit Tests',    env: 'Jest',    color: '#dcdcaa' },
  ]

  return (
    <div className="flex flex-col overflow-hidden flex-1 text-[13px]">
      <div className="p-2 flex-shrink-0" style={{ borderBottom: '1px solid #3e3e42' }}>
        <button
          onClick={handleRun}
          disabled={running}
          className="flex items-center gap-2 px-3 py-1 rounded text-[12px] transition-colors w-full justify-center"
          style={{
            background: running ? '#3a3a3a' : '#007acc',
            color: running ? '#6c6c6c' : '#fff',
            cursor: running ? 'not-allowed' : 'pointer',
          }}
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2l10 6-10 6V2z" /></svg>
          {running ? 'Running...' : 'Run Portfolio'}
        </button>
      </div>
      <div className="overflow-y-auto flex-1 vscode-scrollbar">
        <div className="px-2 py-1">
          <div className="text-[11px] uppercase tracking-wider mb-1 px-2" style={{ color: '#bbbbbb' }}>
            Launch Configurations
          </div>
          {configs.map((cfg, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-white/5 rounded-sm cursor-pointer"
              onClick={handleRun}
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill={cfg.color}><path d="M4 2l10 6-10 6V2z" /></svg>
              <div>
                <div style={{ color: '#cccccc', fontSize: '12px' }}>{cfg.name}</div>
                <div style={{ color: '#858585', fontSize: '10px' }}>{cfg.env}</div>
              </div>
            </div>
          ))}
        </div>
        {output.length > 0 && (
          <div className="mx-2 mt-2 mb-2 p-2 rounded" style={{ background: '#0d1117', border: '1px solid #30363d' }}>
            <div className="text-[10px] mb-1 uppercase tracking-wider" style={{ color: '#6c6c6c' }}>
              Debug Console
            </div>
            {output.map((line, i) => (
              <div
                key={i}
                className="text-[11px] font-mono"
                style={{
                  color: line.startsWith('✓') ? '#73c991' : line.startsWith('⚡') ? '#ffd700' : '#cccccc',
                }}
              >
                {line}
              </div>
            ))}
          </div>
        )}
        <div className="px-2 py-1 mt-1">
          <div className="text-[11px] uppercase tracking-wider mb-1 px-2" style={{ color: '#bbbbbb' }}>
            Breakpoints
          </div>
          <div className="px-4 py-1 text-[11px]" style={{ color: '#6c6c6c' }}>
            No breakpoints set
          </div>
        </div>
      </div>
    </div>
  )
}

function ExtensionsSidebar() {
  const [extSearch, setExtSearch] = useState('')

  const installed = [
    { name: 'ES7+ React/Redux Snippets',   publisher: 'dsznajder',     version: '4.4.3',  icon: '⚛', active: true  },
    { name: 'Tailwind CSS IntelliSense',   publisher: 'bradlc',         version: '0.11.3', icon: '💨', active: true  },
    { name: 'TypeScript Essentials',       publisher: 'ms-vscode',      version: '5.3.2',  icon: '🔷', active: true  },
    { name: 'GitLens — Supercharged',      publisher: 'eamodio',        version: '14.9.0', icon: '🔍', active: true  },
    { name: 'Prettier - Code formatter',  publisher: 'esbenp',          version: '10.1.0', icon: '✨', active: true  },
    { name: 'Auto Rename Tag',             publisher: 'formulahendry',  version: '0.1.10', icon: '🏷', active: true  },
    { name: 'Path Intellisense',           publisher: 'christian',      version: '2.8.5',  icon: '📂', active: false },
  ]

  const recommended = [
    { name: 'Error Lens',   publisher: 'usernamehw', icon: '🔴' },
    { name: 'Import Cost',  publisher: 'wix',         icon: '📦' },
    { name: 'REST Client',  publisher: 'humao',        icon: '🌐' },
  ]

  const filteredInstalled = installed.filter(
    e => !extSearch || e.name.toLowerCase().includes(extSearch.toLowerCase())
  )

  return (
    <div className="flex flex-col overflow-hidden flex-1 text-[13px]">
      <div className="p-2 flex-shrink-0">
        <input
          value={extSearch}
          onChange={e => setExtSearch(e.target.value)}
          placeholder="Search Extensions in Marketplace"
          className="w-full px-2 py-1 text-[12px] rounded outline-none"
          style={{ background: '#3c3c3c', border: '1px solid #5a5a5a', color: '#cccccc', fontFamily: 'monospace' }}
        />
      </div>
      <div className="overflow-y-auto flex-1 vscode-scrollbar">
        <div className="px-3 py-1 text-[11px] uppercase tracking-wider" style={{ color: '#6c6c6c' }}>
          Installed — {filteredInstalled.length}
        </div>
        {filteredInstalled.map((ext, i) => (
          <div key={i} className="flex items-start gap-2 px-3 py-1.5 hover:bg-white/5 cursor-pointer">
            <div className="text-lg flex-shrink-0 leading-none mt-0.5">{ext.icon}</div>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] truncate" style={{ color: '#cccccc' }}>{ext.name}</div>
              <div className="text-[10px]" style={{ color: '#858585' }}>{ext.publisher} · v{ext.version}</div>
            </div>
            <div
              className="flex-shrink-0 w-2.5 h-2.5 rounded-full mt-1.5"
              style={{ background: ext.active ? '#3fb950' : '#6c6c6c' }}
              title={ext.active ? 'Enabled' : 'Disabled'}
            />
          </div>
        ))}
        {!extSearch && (
          <>
            <div className="px-3 py-1 text-[11px] uppercase tracking-wider mt-2" style={{ color: '#6c6c6c' }}>
              Recommended
            </div>
            {recommended.map((ext, i) => (
              <div key={i} className="flex items-start gap-2 px-3 py-1.5 hover:bg-white/5 cursor-pointer">
                <div className="text-lg flex-shrink-0 leading-none mt-0.5">{ext.icon}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] truncate" style={{ color: '#cccccc' }}>{ext.name}</div>
                  <div className="text-[10px]" style={{ color: '#858585' }}>{ext.publisher}</div>
                </div>
                <button
                  className="text-[10px] px-1.5 py-0.5 rounded flex-shrink-0"
                  style={{ background: 'rgba(0,122,204,0.15)', color: '#007acc', border: '1px solid rgba(0,122,204,0.4)' }}
                >
                  Install
                </button>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}

function EditorContent({ fileId }: { fileId: FileId }) {
  switch (fileId) {
    case 'hero':       return <HeroEditor />
    case 'about':      return <AboutEditor />
    case 'skills':     return <SkillsEditor />
    case 'experience': return <ExperienceEditor />
    case 'projects':   return <ProjectsEditor />
    case 'contact':    return <ContactEditor />
  }
}

function Breadcrumb({ fileId }: { fileId: FileId }) {
  const f = FILES.find(f => f.id === fileId)!
  return (
    <div
      className="flex items-center gap-1 px-4 py-1 border-b text-xs flex-shrink-0"
      style={{ borderColor: '#3e3e42', color: '#cccccc', background: '#1e1e1e' }}
    >
      <span style={{ color: '#858585' }}>portfolio</span>
      <span style={{ color: '#858585' }}> › </span>
      <span style={{ color: '#cccccc' }}>{f.name}</span>
    </div>
  )
}

const OUTLINE_MAP: Record<FileId, string[]> = {
  hero:       ['developer', 'stats', 'specializations', 'contact', 'tagline'],
  about:      ['Developer', 'Education', 'profile', 'bio', 'interests'],
  skills:     ['SkillLevel', 'Skill', 'languages', 'mlFrameworks', 'databases', 'mlopsTools', 'aiAreas'],
  experience: ['Experience', 'experience[]', 'education'],
  projects:   ['Project', 'projects[]'],
  contact:    ['ContactInfo', 'contact', 'sendMessage'],
}

const ACTIVITY_ITEMS: { id: ActivityId; Icon: React.FC<{ active: boolean }>; label: string }[] = [
  { id: 'explorer', Icon: ExplorerIcon, label: 'Explorer' },
  { id: 'search',   Icon: SearchIcon,   label: 'Search' },
  { id: 'git',      Icon: GitIcon,      label: 'Source Control' },
  { id: 'run',      Icon: RunDebugIcon, label: 'Run and Debug' },
  { id: 'ext',      Icon: ExtIcon,      label: 'Extensions' },
]

const SIDEBAR_TITLE: Record<ActivityId, string> = {
  explorer: 'Explorer',
  search:   'Search',
  git:      'Source Control',
  run:      'Run and Debug',
  ext:      'Extensions',
}

type StatusPanel = 'notifications' | 'problems' | 'language' | 'encoding' | null

const ALL_NOTIFICATIONS = [
  { id: 1, icon: '✅', title: 'Portfolio deployed', time: 'just now',   color: '#3fb950' },
  { id: 2, icon: '⚡', title: 'Build succeeded in 1.24s', time: '2 min', color: '#ffd700' },
  { id: 3, icon: '🔵', title: 'AI/ML Engineer — Available for hire', time: '5 min', color: '#007acc' },
]

export function VSCodeLayout() {
  const [activeFile,     setActiveFile]     = useState<FileId>('hero')
  const [openFiles,      setOpenFiles]      = useState<FileId[]>(['hero', 'about', 'skills'])
  const [sidebarOpen,    setSidebarOpen]    = useState(true)
  const [activeActivity, setActiveActivity] = useState<ActivityId>('explorer')
  const [explorerOpen,   setExplorerOpen]   = useState(true)
  const [outlineOpen,    setOutlineOpen]    = useState(true)
  const [isMobile,       setIsMobile]       = useState(false)
  const [currentTime,    setCurrentTime]    = useState('')
  const [currentLine,    setCurrentLine]    = useState(1)
  const [statusPanel,    setStatusPanel]    = useState<StatusPanel>(null)
  const [syncing,        setSyncing]        = useState(false)
  const [notifications,  setNotifications]  = useState(ALL_NOTIFICATIONS)
  const [openMenu,       setOpenMenu]       = useState<string | null>(null)
  const editorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      setCurrentTime(d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }))
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])

  // Close dropdown menu on outside click
  useEffect(() => {
    if (!openMenu) return
    const close = () => setOpenMenu(null)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [openMenu])

  const handleSync = () => {
    if (syncing) return
    setSyncing(true)
    setTimeout(() => setSyncing(false), 1500)
  }

  const toggleStatusPanel = (panel: StatusPanel) =>
    setStatusPanel(prev => prev === panel ? null : panel)

  const openFile = (id: FileId) => {
    setActiveFile(id)
    setCurrentLine(1)
    if (!openFiles.includes(id)) setOpenFiles(prev => [...prev, id])
    if (isMobile) setSidebarOpen(false)
    editorRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeFile = (id: FileId, e: React.MouseEvent) => {
    e.stopPropagation()
    const next = openFiles.filter(f => f !== id)
    setOpenFiles(next)
    if (activeFile === id) setActiveFile(next[next.length - 1] ?? 'hero')
  }

  const curFile = FILES.find(f => f.id === activeFile)!

  const handleActivityClick = (id: ActivityId) => {
    if (activeActivity === id) {
      setSidebarOpen(!sidebarOpen)
    } else {
      setActiveActivity(id)
      setSidebarOpen(true)
    }
  }

  // Menu bar items and their actions
  const MENUS: Record<string, { label: string; shortcut?: string; action: () => void }[]> = {
    File: [
      { label: 'hero.tsx',       shortcut: 'Ctrl+1', action: () => { openFile('hero');       setOpenMenu(null) } },
      { label: 'about.tsx',      shortcut: 'Ctrl+2', action: () => { openFile('about');      setOpenMenu(null) } },
      { label: 'skills.ts',      shortcut: 'Ctrl+3', action: () => { openFile('skills');     setOpenMenu(null) } },
      { label: 'experience.ts',  shortcut: 'Ctrl+4', action: () => { openFile('experience'); setOpenMenu(null) } },
      { label: 'projects.tsx',   shortcut: 'Ctrl+5', action: () => { openFile('projects');   setOpenMenu(null) } },
      { label: 'contact.tsx',    shortcut: 'Ctrl+6', action: () => { openFile('contact');    setOpenMenu(null) } },
    ],
    View: [
      { label: 'Toggle Sidebar',   shortcut: 'Ctrl+B', action: () => { setSidebarOpen(v => !v); setOpenMenu(null) } },
      { label: 'Explorer',         shortcut: 'Ctrl+⇧+E', action: () => { setActiveActivity('explorer'); setSidebarOpen(true); setOpenMenu(null) } },
      { label: 'Search',           shortcut: 'Ctrl+⇧+F', action: () => { setActiveActivity('search');   setSidebarOpen(true); setOpenMenu(null) } },
      { label: 'Source Control',   shortcut: 'Ctrl+⇧+G', action: () => { setActiveActivity('git');      setSidebarOpen(true); setOpenMenu(null) } },
      { label: 'Run and Debug',    shortcut: 'Ctrl+⇧+D', action: () => { setActiveActivity('run');      setSidebarOpen(true); setOpenMenu(null) } },
      { label: 'Extensions',       shortcut: 'Ctrl+⇧+X', action: () => { setActiveActivity('ext');      setSidebarOpen(true); setOpenMenu(null) } },
    ],
    Go: [
      { label: 'Go to hero.tsx',       shortcut: '', action: () => { openFile('hero');       setOpenMenu(null) } },
      { label: 'Go to about.tsx',      shortcut: '', action: () => { openFile('about');      setOpenMenu(null) } },
      { label: 'Go to skills.ts',      shortcut: '', action: () => { openFile('skills');     setOpenMenu(null) } },
      { label: 'Go to experience.ts',  shortcut: '', action: () => { openFile('experience'); setOpenMenu(null) } },
      { label: 'Go to projects.tsx',   shortcut: '', action: () => { openFile('projects');   setOpenMenu(null) } },
      { label: 'Go to contact.tsx',    shortcut: '', action: () => { openFile('contact');    setOpenMenu(null) } },
    ],
    Run: [
      { label: 'Run Portfolio',  shortcut: 'F5',       action: () => { setActiveActivity('run'); setSidebarOpen(true); setOpenMenu(null) } },
      { label: 'Start Debugging',shortcut: 'Ctrl+F5',  action: () => { setActiveActivity('run'); setSidebarOpen(true); setOpenMenu(null) } },
    ],
    Terminal: [
      { label: 'New Terminal',    shortcut: 'Ctrl+`',  action: () => { setActiveActivity('run'); setSidebarOpen(true); setOpenMenu(null) } },
      { label: 'Split Terminal',  shortcut: 'Ctrl+⇧+5', action: () => { setOpenMenu(null) } },
    ],
  }

  return (
    <div
      className="flex flex-col overflow-hidden select-none"
      style={{
        height: '100vh',
        background: '#1e1e1e',
        color: '#d4d4d4',
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
      }}
    >
      {/* ─── Portfolio Name Header ────────────────────────────────────────── */}
      <PortfolioHeader />

      {/* ─── VS Code Title Bar ────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between flex-shrink-0 px-3"
        style={{ height: '30px', background: '#3c3c3c', borderBottom: '1px solid #2d2d2d' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
        </div>
        <div className="hidden md:flex items-center gap-0.5 text-xs relative" style={{ color: '#cccccc' }}>
          {['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help'].map(m => (
            <div key={m} className="relative">
              <button
                className="hover:bg-white/10 px-2.5 py-1 rounded transition-colors"
                onClick={e => { e.stopPropagation(); setOpenMenu(openMenu === m ? null : m) }}
                style={{ color: openMenu === m ? '#ffffff' : '#cccccc', background: openMenu === m ? 'rgba(255,255,255,0.1)' : 'transparent' }}
              >
                {m}
              </button>
              {openMenu === m && MENUS[m] && (
                <div
                  className="absolute top-full left-0 mt-0.5 rounded overflow-hidden shadow-2xl z-[100]"
                  style={{ minWidth: '200px', background: '#252526', border: '1px solid #454545' }}
                  onClick={e => e.stopPropagation()}
                >
                  {MENUS[m].map((item, i) => (
                    <button
                      key={i}
                      className="w-full flex items-center justify-between px-3 py-1.5 text-[12px] hover:bg-[#094771] transition-colors text-left"
                      style={{ color: '#cccccc' }}
                      onClick={item.action}
                    >
                      <span>{item.label}</span>
                      {item.shortcut && (
                        <span className="ml-4 text-[10px]" style={{ color: '#858585' }}>{item.shortcut}</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-1 rounded hover:bg-white/10 transition-colors"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ color: '#cccccc' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>
        </div>
      </div>

      {/* ─── Main Area ────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ─── Activity Bar ────────────────────────────────────────────────── */}
        <div
          className="hidden md:flex flex-col items-center py-2 flex-shrink-0"
          style={{ width: '48px', background: '#333333', borderRight: '1px solid #2d2d2d' }}
        >
          <div className="flex flex-col items-center gap-1 flex-1">
            {ACTIVITY_ITEMS.map(({ id, Icon, label }) => (
              <button
                key={id}
                title={label}
                className="w-10 h-10 flex items-center justify-center rounded transition-colors relative group"
                style={{
                  color: activeActivity === id && sidebarOpen ? '#ffffff' : '#858585',
                  borderLeft: activeActivity === id && sidebarOpen ? '2px solid #ffffff' : '2px solid transparent',
                }}
                onClick={() => handleActivityClick(id)}
              >
                <Icon active={activeActivity === id && sidebarOpen} />
                <span
                  className="absolute left-full ml-2 px-2 py-0.5 text-[11px] rounded pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap"
                  style={{ background: '#252526', color: '#cccccc', border: '1px solid #454545' }}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>
          <div className="flex flex-col items-center gap-1">
            <button className="w-10 h-10 flex items-center justify-center" title="Account">
              <AccountIcon active={false} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center" title="Settings">
              <SettingsIcon active={false} />
            </button>
          </div>
        </div>

        {/* ─── Sidebar ─────────────────────────────────────────────────────── */}
        {sidebarOpen && (
          <div
            className="flex-shrink-0 flex flex-col overflow-hidden"
            style={{
              width: isMobile ? '100%' : '240px',
              background: '#252526',
              borderRight: '1px solid #3e3e42',
              zIndex: isMobile ? 50 : undefined,
              position: isMobile ? 'absolute' : undefined,
              top: isMobile ? '82px' : undefined,
              left: isMobile ? '0' : undefined,
              bottom: isMobile ? '22px' : undefined,
            }}
          >
            <div
              className="px-4 py-2 text-[11px] font-bold tracking-widest uppercase flex-shrink-0 flex items-center justify-between"
              style={{ color: '#bbbbbb', letterSpacing: '0.1em' }}
            >
              <span>{SIDEBAR_TITLE[activeActivity]}</span>
              {isMobile && (
                <button onClick={() => setSidebarOpen(false)} style={{ color: '#858585' }}>×</button>
              )}
            </div>

            {activeActivity === 'explorer' && (
              <ExplorerSidebar
                activeFile={activeFile}
                openFiles={openFiles}
                explorerOpen={explorerOpen}
                outlineOpen={outlineOpen}
                setExplorerOpen={setExplorerOpen}
                setOutlineOpen={setOutlineOpen}
                openFile={openFile}
                closeFile={closeFile}
                outlineMap={OUTLINE_MAP}
              />
            )}
            {activeActivity === 'search' && <SearchSidebar openFile={openFile} />}
            {activeActivity === 'git'    && <SourceControlSidebar />}
            {activeActivity === 'run'    && <RunDebugSidebar />}
            {activeActivity === 'ext'    && <ExtensionsSidebar />}
          </div>
        )}

        {/* ─── Editor Area ─────────────────────────────────────────────────── */}
        <div className="flex flex-col flex-1 overflow-hidden" style={{ background: '#1e1e1e' }}>
          {/* Tab Bar */}
          <div
            className="flex items-end flex-shrink-0 overflow-x-auto vscode-tabs-scroll"
            style={{ background: '#252526', borderBottom: '1px solid #3e3e42', minHeight: '35px' }}
          >
            {openFiles.map(fid => {
              const f = FILES.find(x => x.id === fid)!
              const isActive = fid === activeFile
              return (
                <button
                  key={fid}
                  className="flex items-center gap-2 px-4 text-[13px] flex-shrink-0 relative group transition-colors"
                  style={{
                    height: '35px',
                    background: isActive ? '#1e1e1e' : '#2d2d2d',
                    color: isActive ? '#ffffff' : '#8b949e',
                    borderTop: isActive ? '1px solid #007acc' : '1px solid transparent',
                    borderRight: '1px solid #3e3e42',
                  }}
                  onClick={() => openFile(fid)}
                >
                  <FileIcon ext={f.ext} color={f.icon} />
                  <span>{f.name}</span>
                  <span
                    className="opacity-0 group-hover:opacity-100 w-4 h-4 flex items-center justify-center rounded hover:bg-white/20 transition-opacity ml-1"
                    style={{ fontSize: '13px' }}
                    onClick={e => closeFile(fid, e)}
                  >
                    ×
                  </span>
                </button>
              )
            })}
          </div>

          {/* Breadcrumb */}
          <Breadcrumb fileId={activeFile} />

          {/* Code Editor */}
          <div
            ref={editorRef}
            className="flex-1 overflow-y-auto vscode-scrollbar"
            style={{ background: '#1e1e1e' }}
            onScroll={e => {
              const lineHeight = 21
              const estimated = Math.max(1, Math.floor(e.currentTarget.scrollTop / lineHeight) + 1)
              setCurrentLine(Math.min(estimated, curFile.lines))
            }}
          >
            <EditorContent fileId={activeFile} />
          </div>
        </div>
      </div>

      {/* ─── Status Bar ────────────────────────────────────────────────────── */}
      <div className="relative flex-shrink-0">
        {/* Notification popover */}
        {statusPanel === 'notifications' && (
          <div
            className="absolute bottom-full right-0 mb-1 rounded-lg overflow-hidden shadow-2xl z-50"
            style={{ width: '320px', background: '#252526', border: '1px solid #3e3e42' }}
          >
            <div
              className="flex items-center justify-between px-3 py-2"
              style={{ borderBottom: '1px solid #3e3e42', color: '#cccccc', fontSize: '12px' }}
            >
              <span className="font-semibold">Notifications ({notifications.length})</span>
              <button
                onClick={() => { setNotifications([]); setStatusPanel(null) }}
                className="text-[10px] hover:text-white transition-colors"
                style={{ color: '#858585' }}
              >
                Clear all
              </button>
            </div>
            {notifications.length === 0 ? (
              <div className="px-4 py-4 text-[12px] text-center" style={{ color: '#858585' }}>
                No notifications
              </div>
            ) : notifications.map(n => (
              <div
                key={n.id}
                className="flex items-start gap-3 px-3 py-2.5 hover:bg-white/5 cursor-pointer group"
                style={{ borderBottom: '1px solid #3e3e42' }}
              >
                <span style={{ fontSize: '16px', lineHeight: 1 }}>{n.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px]" style={{ color: '#cccccc' }}>{n.title}</div>
                  <div className="text-[10px] mt-0.5" style={{ color: '#858585' }}>{n.time} ago</div>
                </div>
                <button
                  className="opacity-0 group-hover:opacity-100 text-[12px] hover:text-white transition-all flex-shrink-0"
                  style={{ color: '#858585' }}
                  onClick={e => { e.stopPropagation(); setNotifications(prev => prev.filter(x => x.id !== n.id)) }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Problems popover */}
        {statusPanel === 'problems' && (
          <div
            className="absolute bottom-full left-0 mb-1 rounded-lg overflow-hidden shadow-2xl z-50"
            style={{ width: '280px', background: '#252526', border: '1px solid #3e3e42' }}
          >
            <div
              className="flex items-center px-3 py-2"
              style={{ borderBottom: '1px solid #3e3e42', color: '#cccccc', fontSize: '12px' }}
            >
              <span className="font-semibold">Problems</span>
            </div>
            <div className="px-4 py-4 text-[12px] text-center" style={{ color: '#858585' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mx-auto mb-2" stroke="#3fb950" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              No problems found in workspace
            </div>
          </div>
        )}

        {/* Language popover */}
        {statusPanel === 'language' && (
          <div
            className="absolute bottom-full right-12 mb-1 rounded-lg overflow-hidden shadow-2xl z-50"
            style={{ width: '200px', background: '#252526', border: '1px solid #3e3e42' }}
          >
            <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: '#858585', borderBottom: '1px solid #3e3e42' }}>
              Select Language Mode
            </div>
            {['TypeScript React', 'TypeScript', 'JavaScript', 'JSON', 'CSS'].map(lang => (
              <div
                key={lang}
                className="px-3 py-1.5 text-[12px] hover:bg-white/10 cursor-pointer flex items-center gap-2"
                style={{ color: lang === 'TypeScript React' ? '#007acc' : '#cccccc' }}
                onClick={() => setStatusPanel(null)}
              >
                {lang === 'TypeScript React' && (
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="#007acc"><circle cx="4" cy="4" r="4" /></svg>
                )}
                {lang}
              </div>
            ))}
          </div>
        )}

        <div
          className="flex items-center justify-between px-3 flex-shrink-0 text-[11px]"
          style={{ height: '22px', background: '#007acc', color: '#ffffff' }}
        >
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1 hover:bg-white/20 px-1 rounded transition-colors cursor-pointer">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                <path d="M15.145 0L8 5.934 2.147 0H0v.439l5.864 5.899-5.864 5.964V13h2.147L8 7.933 13.853 13H16v-.698L10.136 6.338 16 .439V0h-.855z" />
              </svg>
              main
            </button>
            <button
              className="hidden sm:flex items-center gap-1 hover:bg-white/20 px-1 rounded transition-colors"
              onClick={handleSync}
              title="Sync changes"
            >
              <svg
                width="11" height="11" viewBox="0 0 24 24" fill="currentColor"
                className={syncing ? 'animate-spin' : ''}
              >
                <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" />
              </svg>
              {syncing ? 'Syncing…' : 'Sync'}
            </button>
            <button
              className="hidden sm:flex items-center gap-1 hover:bg-white/20 px-1 rounded transition-colors"
              onClick={() => toggleStatusPanel('problems')}
              title="Problems"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
              0
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" className="ml-1">
                <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
              </svg>
              0
            </button>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button
              className="hover:bg-white/20 px-1 rounded transition-colors"
              title="Active file"
            >
              {curFile.name}
            </button>
            <button className="hover:bg-white/20 px-1 rounded transition-colors" title="Go to line">
              Ln {currentLine}, Col 1
            </button>
            <button
              className="hover:bg-white/20 px-1 rounded transition-colors"
              title="Select encoding"
              onClick={() => toggleStatusPanel('encoding')}
            >
              UTF-8
            </button>
            <button className="hover:bg-white/20 px-1 rounded transition-colors" title="Select line ending">
              CRLF
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="hidden sm:block hover:bg-white/20 px-1 rounded transition-colors"
              title="Select language mode"
              onClick={() => toggleStatusPanel('language')}
            >
              TypeScript React
            </button>
            <span className="flex items-center gap-1">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 4v5l3 3" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
              {currentTime}
            </span>
            <button
              className="hidden sm:flex items-center justify-center w-5 h-full hover:bg-white/20 rounded transition-colors relative"
              title="Notifications"
              onClick={() => toggleStatusPanel('notifications')}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
              </svg>
              {notifications.length > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full text-[8px] flex items-center justify-center font-bold"
                  style={{ background: '#f14c4c', color: '#fff' }}
                >
                  {notifications.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
      <PortfolioChatBot />
    </div>
  )
}

