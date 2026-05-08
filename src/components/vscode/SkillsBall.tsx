'use client'

import React, { useRef, useEffect, useState } from 'react'

const SKILLS = [
  'Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'Hugging Face',
  'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'LLMs',
  'FastAPI', 'Docker', 'Kubernetes', 'MLflow', 'Airflow',
  'PostgreSQL', 'MongoDB', 'AWS', 'Git', 'DVC',
  'NumPy', 'Pandas', 'OpenCV', 'XGBoost', 'SQL',
  'Generative AI', 'RAG', 'MLOps', 'R', 'Feature Eng.',
]

const COLORS = [
  '#569cd6', '#4ec9b0', '#9cdcfe', '#ce9178', '#dcdcaa',
  '#c586c0', '#73c991', '#b5cea8', '#ffd700', '#f48771',
]

interface Tag {
  text: string
  x: number
  y: number
  z: number
  color: string
}

const RADIUS = 120
const SIZE = 280

function buildTags(): Tag[] {
  const n = SKILLS.length
  return SKILLS.map((text, i) => {
    const phi = Math.acos(-1 + (2 * i) / n)
    const theta = Math.sqrt(n * Math.PI) * phi
    return {
      text,
      x: RADIUS * Math.cos(theta) * Math.sin(phi),
      y: RADIUS * Math.sin(theta) * Math.sin(phi),
      z: RADIUS * Math.cos(phi),
      color: COLORS[i % COLORS.length],
    }
  })
}

function applyRotation(tags: Tag[], rx: number, ry: number) {
  const cx = Math.cos(rx), sx = Math.sin(rx)
  const cy = Math.cos(ry), sy = Math.sin(ry)
  for (const t of tags) {
    // Rotate around Y-axis
    const x1 = t.x * cy + t.z * sy
    const z1 = -t.x * sy + t.z * cy
    // Rotate around X-axis
    const y2 = t.y * cx - z1 * sx
    const z2 = t.y * sx + z1 * cx
    t.x = x1
    t.y = y2
    t.z = z2
  }
}

export function SkillsBall() {
  const tagsRef = useRef<Tag[]>(buildTags())
  const isDragging = useRef(false)
  const lastPos = useRef({ x: 0, y: 0 })
  const velRef = useRef({ x: 0.004, y: 0.006 })
  const frameRef = useRef<number>(0)
  const [, redraw] = useState(0)

  useEffect(() => {
    const loop = () => {
      if (!isDragging.current) {
        // Decay toward steady auto-spin
        velRef.current.x = velRef.current.x * 0.97 + 0.003 * 0.03
        velRef.current.y = velRef.current.y * 0.97 + 0.004 * 0.03
        applyRotation(tagsRef.current, velRef.current.y * 0.4, velRef.current.x * 0.4)
      }
      redraw(n => n + 1)
      frameRef.current = requestAnimationFrame(loop)
    }
    frameRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frameRef.current)
  }, [])

  const getPos = (e: React.MouseEvent | React.TouchEvent) =>
    'touches' in e
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
      : { x: (e as React.MouseEvent).clientX, y: (e as React.MouseEvent).clientY }

  const onDown = (e: React.MouseEvent | React.TouchEvent) => {
    isDragging.current = true
    lastPos.current = getPos(e)
  }

  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging.current) return
    const pos = getPos(e)
    const dx = pos.x - lastPos.current.x
    const dy = pos.y - lastPos.current.y
    velRef.current = { x: dx * 0.008, y: dy * 0.008 }
    applyRotation(tagsRef.current, dy * 0.005, dx * 0.005)
    lastPos.current = pos
  }

  const onUp = () => {
    isDragging.current = false
  }

  const sorted = [...tagsRef.current].sort((a, b) => a.z - b.z)

  return (
    <div
      style={{
        width: SIZE,
        height: SIZE,
        position: 'relative',
        userSelect: 'none',
        cursor: isDragging.current ? 'grabbing' : 'grab',
      }}
      onMouseDown={onDown}
      onMouseMove={onMove}
      onMouseUp={onUp}
      onMouseLeave={onUp}
      onTouchStart={onDown}
      onTouchMove={onMove}
      onTouchEnd={onUp}
    >
      {/* Sphere backdrop glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: RADIUS * 2 + 20,
            height: RADIUS * 2 + 20,
            borderRadius: '50%',
            border: '1px solid rgba(86,156,214,0.15)',
            background:
              'radial-gradient(circle at 35% 35%, rgba(86,156,214,0.08) 0%, rgba(78,201,176,0.04) 50%, transparent 70%)',
            boxShadow: 'inset 0 0 50px rgba(86,156,214,0.05), 0 0 30px rgba(86,156,214,0.05)',
          }}
        />
      </div>

      {/* Skill tags */}
      {sorted.map(tag => {
        const depth = (tag.z + RADIUS) / (RADIUS * 2) // 0 (back) → 1 (front)
        const opacity = 0.2 + depth * 0.8
        const fontSize = 8 + depth * 7 // 8px → 15px
        const glow = depth > 0.6

        return (
          <span
            key={tag.text}
            style={{
              position: 'absolute',
              left: SIZE / 2 + tag.x,
              top: SIZE / 2 + tag.y,
              transform: 'translate(-50%, -50%)',
              color: tag.color,
              opacity,
              fontSize: `${fontSize}px`,
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              fontWeight: depth > 0.5 ? 600 : 400,
              letterSpacing: depth > 0.6 ? '0.3px' : '0',
              textShadow: glow ? `0 0 ${10 * depth}px ${tag.color}90` : 'none',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              zIndex: Math.round(depth * 100),
            }}
          >
            {tag.text}
          </span>
        )
      })}
    </div>
  )
}
