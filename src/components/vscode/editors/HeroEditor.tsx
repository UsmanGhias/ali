'use client'

import React from 'react'

const C = {
  comment:  '#6a9955',
  keyword:  '#569cd6',
  string:   '#ce9178',
  fn:       '#dcdcaa',
  variable: '#9cdcfe',
  type:     '#4ec9b0',
  number:   '#b5cea8',
  text:     '#d4d4d4',
  linenum:  '#858585',
  prop:     '#9cdcfe',
  import:   '#c586c0',
  bracket:  '#ffd700',
  op:       '#d4d4d4',
}

const k = (t: string) => <span style={{ color: C.keyword }}>{t}</span>
const s = (t: string) => <span style={{ color: C.string }}>{t}</span>
const c = (t: string) => <span style={{ color: C.comment }}>{t}</span>
const fn = (t: string) => <span style={{ color: C.fn }}>{t}</span>
const v = (t: string) => <span style={{ color: C.variable }}>{t}</span>
const ty = (t: string) => <span style={{ color: C.type }}>{t}</span>
const n = (t: string) => <span style={{ color: C.number }}>{t}</span>
const p = (t: string) => <span style={{ color: C.prop }}>{t}</span>
const im = (t: string) => <span style={{ color: C.import }}>{t}</span>
const br = (t: string) => <span style={{ color: C.bracket }}>{t}</span>
const tx = (t: string) => <span style={{ color: C.text }}>{t}</span>

interface LineProps { num: number; children?: React.ReactNode }
const L = ({ num, children }: LineProps) => (
  <div className="flex group hover:bg-[#2a2d2e]/40 min-h-[21px] leading-[21px]">
    <span
      className="select-none w-12 text-right pr-5 text-[13px] flex-shrink-0 font-mono"
      style={{ color: C.linenum }}
    >
      {num}
    </span>
    <span className="text-[13px] font-mono whitespace-pre">{children ?? ' '}</span>
  </div>
)

export function HeroEditor() {
  return (
    <div className="py-2">
      <L num={1}>{k('import')} {tx('React ')} {k('from')} {s("'react'")}</L>
      <L num={2} />
      <L num={3}>{c('/**')}</L>
      <L num={4}>{c(' * ╔══════════════════════════════════════╗')}</L>
      <L num={5}>{c(' * ║       ALI RAZA — PORTFOLIO           ║')}</L>
      <L num={6}>{c(' * ║       Senior AI/ML Engineer          ║')}</L>
      <L num={7}>{c(' * ╚══════════════════════════════════════╝')}</L>
      <L num={8}>{c(' */')}</L>
      <L num={9} />
      <L num={10}>{c('// ──────────────────────────────────────────')}</L>
      <L num={11}>{c('// DEVELOPER INFO')}</L>
      <L num={12}>{c('// ──────────────────────────────────────────')}</L>
      <L num={13} />
      <L num={14}>{k('const')} {v('developer')} {tx('= ')} {br('{')}</L>
      <L num={15}>{tx('  ')}{p('name')}     {tx(': ')} {s('"Ali Raza"')}{tx(',')}</L>
      <L num={16}>{tx('  ')}{p('role')}     {tx(': ')} {s('"Senior AI/ML Engineer"')}{tx(',')}</L>
      <L num={17}>{tx('  ')}{p('location')}{tx(': ')} {s('"Pakistan 🇵🇰"')}{tx(',')}</L>
      <L num={18}>{tx('  ')}{p('available')}{tx(': ')} {k('true')}{tx(',')}{tx('  ')}{c('// open for projects')}</L>
      <L num={19} />
      <L num={20}>{tx('  ')}{c('// Achievement Stats')}</L>
      <L num={21}>{tx('  ')}{p('stats')}{tx(': ')} {br('{')}</L>
      <L num={22}>{tx('    ')}{p('projectsCompleted')}{tx(': ')} {n('50')}{tx(',')}</L>
      <L num={23}>{tx('    ')}{p('happyClients')}    {tx(': ')} {n('22')}{tx(',')}</L>
      <L num={24}>{tx('    ')}{p('yearsExperience')} {tx(': ')} {n('3')}{tx(',')}</L>
      <L num={25}>{tx('    ')}{p('jobSuccessRate')}  {tx(': ')} {n('100')}{tx(',')}{tx('  ')}{c('// %')}</L>
      <L num={26}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={27} />
      <L num={28}>{tx('  ')}{c('// Core Specializations')}</L>
      <L num={29}>{tx('  ')}{p('specializations')}{tx(': ')} {br('[')}</L>
      <L num={30}>{tx('    ')} {s('"Machine Learning"')}{tx(',')}</L>
      <L num={31}>{tx('    ')} {s('"Deep Learning"')}{tx(',')}</L>
      <L num={32}>{tx('    ')} {s('"Natural Language Processing (NLP)"')}{tx(',')}</L>
      <L num={33}>{tx('    ')} {s('"Computer Vision"')}{tx(',')}</L>
      <L num={34}>{tx('    ')} {s('"MLOps & Production Systems"')}{tx(',')}</L>
      <L num={35}>{tx('    ')} {s('"Generative AI & LLMs"')}{tx(',')}</L>
      <L num={36}>{tx('  ')}{br(']')}{tx(',')}</L>
      <L num={37} />
      <L num={38}>{tx('  ')}{p('contact')}{tx(': ')} {br('{')}</L>
      <L num={39}>{tx('    ')}{p('email')}   {tx(': ')} {s('"ali.raza@gmail.com"')}{tx(',')}</L>
      <L num={40}>{tx('    ')}{p('phone')}   {tx(': ')} {s('"+92 312 6912440"')}{tx(',')}</L>
      <L num={41}>{tx('    ')}{p('upwork')}  {tx(': ')} {s('"upwork.com/fl/ali-raza-ml"')}{tx(',')}</L>
      <L num={42}>{tx('    ')}{p('github')}  {tx(': ')} {s('"github.com/aliraza"')}{tx(',')}</L>
      <L num={43}>{tx('    ')}{p('linkedin')}{tx(': ')} {s('"linkedin.com/in/ali-raza"')}{tx(',')}</L>
      <L num={44}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={45}>{br('}')}</L>
      <L num={46} />
      <L num={47}>{c('// ──────────────────────────────────────────')}</L>
      <L num={48}>{c('// TAGLINE')}</L>
      <L num={49}>{c('// ──────────────────────────────────────────')}</L>
      <L num={50} />
      <L num={51}>{k('const')} {v('tagline')} {tx('= ')}{br('`')}</L>
      <L num={52}>{tx('  ')}<span style={{ color: C.string }}>Senior AI/ML engineer focused on end-to-end</span></L>
      <L num={53}>{tx('  ')}<span style={{ color: C.string }}>model development, deployment, and intelligent</span></L>
      <L num={54}>{tx('  ')}<span style={{ color: C.string }}>automation. Building production-grade ML systems</span></L>
      <L num={55}>{tx('  ')}<span style={{ color: C.string }}>that create real business value for global clients.</span></L>
      <L num={56}>{br('`')}</L>
      <L num={57} />
      <L num={58}>{k('export')} {k('default')} {v('developer')}</L>
      <L num={59} />
    </div>
  )
}
