'use client'

import React, { useState, useEffect, useRef } from 'react'
import { HeroEditor } from './editors/HeroEditor'
import { AboutEditor } from './editors/AboutEditor'
import { SkillsEditor } from './editors/SkillsEditor'
import { ExperienceEditor } from './editors/ExperienceEditor'
import { ProjectsEditor } from './editors/ProjectsEditor'
import { ContactEditor } from './editors/ContactEditor'

// ─── File definitions ────────────────────────────────────────────────────────

type FileId = 'hero' | 'about' | 'skills' | 'experience' | 'projects' | 'contact'

interface VSFile {
  id: FileId
  name: string
  ext: 'tsx' | 'ts'
  icon: string   // SVG path fill color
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

// ─── Icons ───────────────────────────────────────────────────────────────────

function TsIcon({ color = '#3178c6' }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="3" fill={color} />
      <text x="5" y="24" fill="white" fontSize="17" fontWeight="bold" fontFamily="monospace">
        {color === '#3178c6' ? 'TS' : 'JS'}
      </text>
    </svg>
  )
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

// ─── Activity Bar Icons ───────────────────────────────────────────────────────

function ExplorerIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M20 6h-2.18c.07-.44.18-.86.18-1.3C18 2.1 15.9 0 13.3 0c-1.4 0-2.5.6-3.3 1.53L9 3 7.98 1.51C7.18.6 6.08 0 4.68 0 2.1 0 0 2.1 0 4.7c0 .44.11.86.18 1.3H0v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-4.3c1.2 0 2.3.82 2.3 2C15.3 4.9 14.2 6 13 6H9.5l1.6-2.2c.45-.6 1.15-.1 1.9-2.1zM2 4.7C2 3.2 3.2 2 4.68 2c.72 0 1.4.31 1.88.86L8.5 5.5C8 5.8 7.5 6 7 6H2V4.7zM20 20H2V8h18v12z" />
    </svg>
  )
}

function SearchIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M15.25 0a8.25 8.25 0 0 0-6.18 13.72L1 21.88l1.12 1.12 8.06-8.06A8.25 8.25 0 1 0 15.25 0zm0 15a6.75 6.75 0 1 1 0-13.5 6.75 6.75 0 0 1 0 13.5z" />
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

function ExtIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#ffffff' : '#858585'}>
      <path d="M16.67 13.13C18.04 13.13 19 14.16 19 15.4v3.47C19 20 17.95 21 16.67 21H3.33C2.04 21 1 20 1 18.87V15.4c0-1.24.96-2.27 2.33-2.27h.88V8.27c0-1.24.96-2.27 2.13-2.27h1.25L9 4h8l1.42 2H20c1.1 0 2 .9 2 2v8h-2.5l-1.5-2.77c-.25-.45-.96-.1-.63.37l1.6 2.4H16.67zM3 18.8h14v-3.4H3v3.4z" />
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

// ─── Editor content router ───────────────────────────────────────────────────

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

// ─── Breadcrumb ──────────────────────────────────────────────────────────────

function Breadcrumb({ fileId }: { fileId: FileId }) {
  const f = FILES.find(f => f.id === fileId)!
  return (
    <div className="flex items-center gap-1 px-4 py-1 border-b text-xs" style={{
      borderColor: '#3e3e42',
      color: '#cccccc',
      background: '#1e1e1e',
    }}>
      <span style={{ color: '#858585' }}>portfolio</span>
      <span style={{ color: '#858585' }}> › </span>
      <span style={{ color: '#cccccc' }}>{f.name}</span>
    </div>
  )
}

// ─── Main VS Code Layout ─────────────────────────────────────────────────────

export function VSCodeLayout() {
  const [activeFile, setActiveFile] = useState<FileId>('hero')
  const [openFiles, setOpenFiles] = useState<FileId[]>(['hero', 'about', 'skills'])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeActivity, setActiveActivity] = useState<'explorer' | 'search' | 'git' | 'ext'>('explorer')
  const [explorerOpen, setExplorerOpen] = useState(true)
  const [outlineOpen, setOutlineOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [currentTime, setCurrentTime] = useState('')
  const [currentLine, setCurrentLine] = useState(1)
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

  const openFile = (id: FileId) => {
    setActiveFile(id)
    setCurrentLine(1)
    if (!openFiles.includes(id)) {
      setOpenFiles(prev => [...prev, id])
    }
    if (isMobile) setSidebarOpen(false)
    editorRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeFile = (id: FileId, e: React.MouseEvent) => {
    e.stopPropagation()
    const next = openFiles.filter(f => f !== id)
    setOpenFiles(next)
    if (activeFile === id) {
      setActiveFile(next[next.length - 1] ?? 'hero')
    }
  }

  const curFile = FILES.find(f => f.id === activeFile)!

  // ── Outline entries per file ─────────────────────────────────────────────
  const outlineMap: Record<FileId, string[]> = {
    hero:       ['developer', 'stats', 'specializations', 'contact', 'tagline'],
    about:      ['Developer', 'Education', 'profile', 'bio', 'interests'],
    skills:     ['SkillLevel', 'Skill', 'languages', 'mlFrameworks', 'databases', 'mlopsTools', 'aiAreas'],
    experience: ['Experience', 'experience[]', 'education'],
    projects:   ['Project', 'projects[]'],
    contact:    ['ContactInfo', 'contact', 'sendMessage'],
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
      {/* ─── Title Bar ─────────────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between flex-shrink-0 px-3"
        style={{ height: '30px', background: '#3c3c3c', borderBottom: '1px solid #2d2d2d' }}
      >
        {/* macOS-style traffic lights */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
        </div>

        {/* Menu bar */}
        <div className="hidden md:flex items-center gap-4 text-xs" style={{ color: '#cccccc' }}>
          {['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help'].map(m => (
            <span key={m} className="hover:bg-white/10 px-2 py-0.5 rounded cursor-default">{m}</span>
          ))}
        </div>

        {/* Center title */}
        <div className="text-xs" style={{ color: '#cccccc' }}>
          ali-raza-portfolio — Visual Studio Code
        </div>

        {/* Right: time + mobile menu */}
        <div className="flex items-center gap-3">
          <span className="text-xs hidden md:block" style={{ color: '#858585' }}>{currentTime}</span>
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

      {/* ─── Main Area ─────────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ─── Activity Bar ────────────────────────────────────────────────── */}
        <div
          className="hidden md:flex flex-col items-center py-2 flex-shrink-0"
          style={{ width: '48px', background: '#333333', borderRight: '1px solid #2d2d2d' }}
        >
          {/* Top icons */}
          <div className="flex flex-col items-center gap-1 flex-1">
            {[
              { id: 'explorer' as const, Icon: ExplorerIcon },
              { id: 'search'   as const, Icon: SearchIcon },
              { id: 'git'      as const, Icon: GitIcon },
              { id: 'ext'      as const, Icon: ExtIcon },
            ].map(({ id, Icon }) => (
              <button
                key={id}
                className="w-10 h-10 flex items-center justify-center rounded transition-colors relative"
                style={{
                  color: activeActivity === id ? '#ffffff' : '#858585',
                  borderLeft: activeActivity === id ? '2px solid #ffffff' : '2px solid transparent',
                }}
                onClick={() => {
                  setActiveActivity(id)
                  setSidebarOpen(activeActivity !== id || !sidebarOpen)
                }}
              >
                <Icon active={activeActivity === id} />
              </button>
            ))}
          </div>

          {/* Bottom icons */}
          <div className="flex flex-col items-center gap-1">
            <button className="w-10 h-10 flex items-center justify-center">
              <AccountIcon active={false} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center">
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
              top: isMobile ? '30px' : undefined,
              left: isMobile ? '0' : undefined,
              bottom: isMobile ? '22px' : undefined,
            }}
          >
            {/* Sidebar Title */}
            <div
              className="px-4 py-2 text-[11px] font-bold tracking-widest uppercase flex-shrink-0"
              style={{ color: '#bbbbbb', letterSpacing: '0.1em' }}
            >
              Explorer
            </div>

            <div className="overflow-y-auto flex-1 vscode-scrollbar">

              {/* OPEN EDITORS */}
              <div className="mb-1">
                <button
                  className="w-full flex items-center gap-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider hover:bg-white/5 transition-colors"
                  style={{ color: '#bbbbbb' }}
                  onClick={() => {}}
                >
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M5 4l6 4-6 4V4z" />
                  </svg>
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
                          onClick={(e) => closeFile(fid, e)}
                          style={{ fontSize: '12px' }}
                        >
                          ×
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* PORTFOLIO */}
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
                    {/* src folder */}
                    <div className="flex items-center gap-1 px-2 py-0.5" style={{ color: '#e8c07d' }}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M1.5 14h13l.5-.5V5l-.5-.5H7.71l-.86-.85L6.5 3.5h-5l-.5.5v10l.5.5z" fill="#dcb67a" />
                      </svg>
                      <span className="text-[13px]">src</span>
                    </div>

                    {/* Files */}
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

              {/* OUTLINE */}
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
                        className="flex items-center gap-2 px-2 py-0.5 text-[12px] hover:bg-white/5 rounded-sm cursor-default"
                        style={{ color: '#cccccc' }}
                      >
                        <span style={{ color: '#75beff', fontSize: '10px' }}>⬡</span>
                        {symbol}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* TIMELINE */}
              <div className="mb-1">
                <button
                  className="w-full flex items-center gap-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider hover:bg-white/5 transition-colors"
                  style={{ color: '#bbbbbb' }}
                >
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M5 4l6 4-6 4V4z" />
                  </svg>
                  Timeline
                </button>
                <div className="ml-4 px-2 py-1 text-[11px]" style={{ color: '#6c6c6c' }}>
                  Local History • {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── Editor Area ─────────────────────────────────────────────────── */}
        <div className="flex flex-col flex-1 overflow-hidden" style={{ background: '#1e1e1e' }}>

          {/* Tab Bar */}
          <div
            className="flex items-end flex-shrink-0 overflow-x-auto vscode-tabs-scroll"
            style={{
              background: '#252526',
              borderBottom: '1px solid #3e3e42',
              minHeight: '35px',
            }}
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
                    onClick={(e) => closeFile(fid, e)}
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
            onScroll={(e) => {
              const el = e.currentTarget
              const lineHeight = 21
              const scrollTop = el.scrollTop
              const estimated = Math.max(1, Math.floor(scrollTop / lineHeight) + 1)
              setCurrentLine(Math.min(estimated, curFile.lines))
            }}
          >
            <EditorContent fileId={activeFile} />
          </div>
        </div>
      </div>

      {/* ─── Status Bar ──────────────────────────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-3 flex-shrink-0 text-[11px]"
        style={{
          height: '22px',
          background: '#007acc',
          color: '#ffffff',
        }}
      >
        {/* Left */}
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
              <path d="M15.145 0L8 5.934 2.147 0H0v.439l5.864 5.899-5.864 5.964V13h2.147L8 7.933 13.853 13H16v-.698L10.136 6.338 16 .439V0h-.855z" />
            </svg>
            main
          </span>
          <span className="hidden sm:block">⟳ Sync</span>
          <span className="hidden sm:flex items-center gap-1">
            <span>⚠</span>
            <span>0</span>
            <span className="ml-1">✕</span>
            <span>0</span>
          </span>
        </div>

        {/* Center */}
        <div className="hidden md:flex items-center gap-3">
          <span>{curFile.name}</span>
          <span>Ln {currentLine}, Col 1</span>
          <span>UTF-8</span>
          <span>CRLF</span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:block">TypeScript React</span>
          <span className="flex items-center gap-1">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 4v5l3 3" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            {currentTime}
          </span>
          <span className="hidden sm:block">🔔</span>
        </div>
      </div>
    </div>
  )
}
