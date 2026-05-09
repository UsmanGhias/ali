'use client'

import React, { useRef, useEffect, useState } from 'react'
import type { IconType } from 'react-icons'
import {
  SiPython, SiPytorch, SiTensorflow, SiScikitlearn, SiHuggingface,
  SiDocker, SiKubernetes, SiMlflow, SiApacheairflow,
  SiPostgresql, SiMongodb, SiGit, SiDvc,
  SiNumpy, SiPandas, SiOpencv, SiFastapi, SiR, SiMysql,
} from 'react-icons/si'
import {
  TbBrain, TbEye, TbRobot, TbCloud, TbChartBar,
  TbSparkles, TbDatabase, TbServer, TbWand,
} from 'react-icons/tb'

interface SkillDef {
  text: string
  Icon: IconType
  color: string
}

const SKILLS_DATA: SkillDef[] = [
  { text: 'Python',          Icon: SiPython,         color: '#3776AB' },
  { text: 'PyTorch',         Icon: SiPytorch,        color: '#EE4C2C' },
  { text: 'TensorFlow',      Icon: SiTensorflow,     color: '#FF6F00' },
  { text: 'Scikit-learn',    Icon: SiScikitlearn,    color: '#F7931E' },
  { text: 'Hugging Face',    Icon: SiHuggingface,    color: '#FFD21E' },
  { text: 'Machine Learning', Icon: TbBrain,          color: '#4ec9b0' },
  { text: 'Deep Learning',   Icon: TbBrain,          color: '#c586c0' },
  { text: 'NLP',             Icon: TbRobot,          color: '#9cdcfe' },
  { text: 'Computer Vision', Icon: TbEye,            color: '#569cd6' },
  { text: 'LLMs',            Icon: TbSparkles,       color: '#dcdcaa' },
  { text: 'FastAPI',         Icon: SiFastapi,        color: '#009688' },
  { text: 'Docker',          Icon: SiDocker,         color: '#2496ED' },
  { text: 'Kubernetes',      Icon: SiKubernetes,     color: '#326CE5' },
  { text: 'MLflow',          Icon: SiMlflow,         color: '#0194E2' },
  { text: 'Airflow',         Icon: SiApacheairflow,  color: '#017CEE' },
  { text: 'PostgreSQL',      Icon: SiPostgresql,     color: '#4169E1' },
  { text: 'MongoDB',         Icon: SiMongodb,        color: '#47A248' },
  { text: 'AWS',             Icon: TbCloud,          color: '#FF9900' },
  { text: 'Git',             Icon: SiGit,            color: '#F05032' },
  { text: 'DVC',             Icon: SiDvc,            color: '#945DD5' },
  { text: 'NumPy',           Icon: SiNumpy,          color: '#013243' },
  { text: 'Pandas',          Icon: SiPandas,         color: '#150458' },
  { text: 'OpenCV',          Icon: SiOpencv,         color: '#5C3EE8' },
  { text: 'XGBoost',         Icon: TbChartBar,       color: '#f48771' },
  { text: 'SQL',             Icon: SiMysql,          color: '#4479A1' },
  { text: 'Generative AI',   Icon: TbSparkles,       color: '#ffd700' },
  { text: 'RAG',             Icon: TbDatabase,       color: '#73c991' },
  { text: 'MLOps',           Icon: TbServer,         color: '#b5cea8' },
  { text: 'R',               Icon: SiR,              color: '#276DC3' },
  { text: 'Feature Eng.',    Icon: TbWand,           color: '#ce9178' },
]

interface Tag {
  text: string
  Icon: IconType
  x: number
  y: number
  z: number
  color: string
}

const RADIUS = 130
const SIZE = 300

function buildTags(): Tag[] {
  const n = SKILLS_DATA.length
  return SKILLS_DATA.map((skill, i) => {
    const phi = Math.acos(-1 + (2 * i) / n)
    const theta = Math.sqrt(n * Math.PI) * phi
    return {
      text: skill.text,
      Icon: skill.Icon,
      x: RADIUS * Math.cos(theta) * Math.sin(phi),
      y: RADIUS * Math.sin(theta) * Math.sin(phi),
      z: RADIUS * Math.cos(phi),
      color: skill.color,
    }
  })
}

function applyRotation(tags: Tag[], rx: number, ry: number) {
  const cx = Math.cos(rx), sx = Math.sin(rx)
  const cy = Math.cos(ry), sy = Math.sin(ry)
  for (const t of tags) {
    const x1 = t.x * cy + t.z * sy
    const z1 = -t.x * sy + t.z * cy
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
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const loop = () => {
      if (!isDragging.current) {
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
        transition: 'filter 0.4s ease',
        filter: isHovered ? 'brightness(1.35)' : 'brightness(1)',
      }}
      onMouseDown={onDown}
      onMouseMove={onMove}
      onMouseUp={onUp}
      onMouseLeave={() => { onUp(); setIsHovered(false) }}
      onMouseEnter={() => setIsHovered(true)}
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
            border: '1px solid rgba(86,156,214,0.2)',
            background:
              'radial-gradient(circle at 35% 35%, rgba(86,156,214,0.1) 0%, rgba(78,201,176,0.06) 50%, transparent 70%)',
            boxShadow: 'inset 0 0 50px rgba(86,156,214,0.07), 0 0 30px rgba(86,156,214,0.07)',
          }}
        />
      </div>

      {/* Skill tags — icon + name */}
      {sorted.map(tag => {
        const depth = (tag.z + RADIUS) / (RADIUS * 2) // 0 (back) → 1 (front)
        const opacity = 0.18 + depth * 0.82
        const fontSize = 8 + depth * 6  // 8px → 14px
        const iconSize = fontSize * 1.1
        const glow = depth > 0.6
        const { Icon } = tag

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
              textShadow: glow ? `0 0 ${10 * depth}px ${tag.color}99` : 'none',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              zIndex: Math.round(depth * 100),
              display: 'flex',
              alignItems: 'center',
              gap: `${fontSize * 0.35}px`,
            }}
          >
            <Icon size={iconSize} style={{ flexShrink: 0 }} />
            {tag.text}
          </span>
        )
      })}
    </div>
  )
}
