'use client'

import React from 'react'

const C = {
  comment:  '#6a9955',
  keyword:  '#569cd6',
  string:   '#ce9178',
  variable: '#9cdcfe',
  type:     '#4ec9b0',
  number:   '#b5cea8',
  text:     '#d4d4d4',
  linenum:  '#858585',
  prop:     '#9cdcfe',
  bracket:  '#ffd700',
}

const k = (t: string) => <span style={{ color: C.keyword }}>{t}</span>
const s = (t: string) => <span style={{ color: C.string }}>{t}</span>
const c = (t: string) => <span style={{ color: C.comment }}>{t}</span>
const v = (t: string) => <span style={{ color: C.variable }}>{t}</span>
const ty = (t: string) => <span style={{ color: C.type }}>{t}</span>
const p = (t: string) => <span style={{ color: C.prop }}>{t}</span>
const br = (t: string) => <span style={{ color: C.bracket }}>{t}</span>
const tx = (t: string) => <span style={{ color: C.text }}>{t}</span>
const n = (t: string) => <span style={{ color: C.number }}>{t}</span>

interface LineProps { num: number; children?: React.ReactNode }
const L = ({ num, children }: LineProps) => (
  <div className="flex group hover:bg-[#2a2d2e]/40 min-h-[21px] leading-[21px]">
    <span className="select-none w-12 text-right pr-5 text-[13px] flex-shrink-0 font-mono" style={{ color: C.linenum }}>{num}</span>
    <span className="text-[13px] font-mono whitespace-pre">{children ?? ' '}</span>
  </div>
)

export function ExperienceEditor() {
  return (
    <div className="py-2">
      <L num={1}>{c('// Professional Experience — Ali Raza')}</L>
      <L num={2}>{c('// Senior AI/ML Engineer | 3+ Years Building Production Systems')}</L>
      <L num={3} />
      <L num={4}>{k('interface')} {ty('Experience')} {br('{')}</L>
      <L num={5}>{tx('  ')}{p('company')}     {tx(': ')} {ty('string')}</L>
      <L num={6}>{tx('  ')}{p('role')}        {tx(': ')} {ty('string')}</L>
      <L num={7}>{tx('  ')}{p('period')}      {tx(': ')} {ty('string')}</L>
      <L num={8}>{tx('  ')}{p('type')}        {tx(': ')} {ty('string')}</L>
      <L num={9}>{tx('  ')}{p('achievements')}{tx(': ')} {ty('string[]')}</L>
      <L num={10}>{tx('  ')}{p('stack')}      {tx(': ')} {ty('string[]')}</L>
      <L num={11}>{br('}')}</L>
      <L num={12} />
      <L num={13}>{k('const')} {v('experience')}{tx(': ')}{ty('Experience[]')} {tx('= ')} {br('[')}</L>
      <L num={14} />
      <L num={15}>{tx('  ')}{c('// ── Current Role ─────────────────────')}</L>
      <L num={16}>{tx('  ')}{br('{')}</L>
      <L num={17}>{tx('    ')}{p('company')}    {tx(': ')} {s('"Partsnord Europe AB"')}{tx(',')}</L>
      <L num={18}>{tx('    ')}{p('role')}       {tx(': ')} {s('"Senior AI/ML Engineer"')}{tx(',')}</L>
      <L num={19}>{tx('    ')}{p('period')}     {tx(': ')} {s('"Oct 2025 — Present"')}{tx(',')}</L>
      <L num={20}>{tx('    ')}{p('location')}   {tx(': ')} {s('"Europe (Remote)"')}{tx(',')}</L>
      <L num={21}>{tx('    ')}{p('current')}    {tx(': ')} {k('true')}{tx(',')}</L>
      <L num={22}>{tx('    ')}{p('achievements')}{tx(': ')} {br('[')}</L>
      <L num={23}>{tx('      ')} {s('"Led AI initiatives for inventory optimization"')}{tx(',')}</L>
      <L num={24}>{tx('      ')} {s('"Developed ML pipelines for demand planning"')}{tx(',')}</L>
      <L num={25}>{tx('      ')} {s('"Established ML best practices & monitoring"')}{tx(',')}</L>
      <L num={26}>{tx('    ')}{br(']')}{tx(',')}</L>
      <L num={27}>{tx('    ')}{p('stack')}      {tx(': ')} {br('[')}{s('"Python"')}{tx(', ')}{s('"PyTorch"')}{tx(', ')}{s('"PostgreSQL"')}{tx(', ')}{s('"FastAPI"')}{tx(', ')}{s('"MLOps"')}{br(']')}{tx(',')}</L>
      <L num={28}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={29} />
      <L num={30}>{tx('  ')}{c('// ── TechSolutions (CEO) ──────────────')}</L>
      <L num={31}>{tx('  ')}{br('{')}</L>
      <L num={32}>{tx('    ')}{p('company')}    {tx(': ')} {s('"TechSolutions"')}{tx(',')}</L>
      <L num={33}>{tx('    ')}{p('role')}       {tx(': ')} {s('"Chief Executive Officer"')}{tx(',')}</L>
      <L num={34}>{tx('    ')}{p('period')}     {tx(': ')} {s('"Apr 2025 — Present"')}{tx(',')}</L>
      <L num={35}>{tx('    ')}{p('location')}   {tx(': ')} {s('"Pakistan (On-site)"')}{tx(',')}</L>
      <L num={36}>{tx('    ')}{p('achievements')}{tx(': ')} {br('[')}</L>
      <L num={37}>{tx('      ')} {s('"Led AI project delivery for global clients"')}{tx(',')}</L>
      <L num={38}>{tx('      ')} {s('"Developed healthcare analytics platform"')}{tx(',')}</L>
      <L num={39}>{tx('      ')} {s('"Multi-platform solutions for healthcare teams"')}{tx(',')}</L>
      <L num={40}>{tx('    ')}{br(']')}{tx(',')}</L>
      <L num={41}>{tx('    ')}{p('stack')}      {tx(': ')} {br('[')}{s('"Python"')}{tx(', ')}{s('"AI Strategy"')}{tx(', ')}{s('"Healthcare Analytics"')}{br(']')}{tx(',')}</L>
      <L num={42}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={43} />
      <L num={44}>{tx('  ')}{c('// ── Upwork Freelance ─────────────────')}</L>
      <L num={45}>{tx('  ')}{br('{')}</L>
      <L num={46}>{tx('    ')}{p('company')}    {tx(': ')} {s('"Upwork (Freelance)"')}{tx(',')}</L>
      <L num={47}>{tx('    ')}{p('role')}       {tx(': ')} {s('"AI/ML Engineer"')}{tx(',')}</L>
      <L num={48}>{tx('    ')}{p('period')}     {tx(': ')} {s('"May 2024 — Present"')}{tx(',')}</L>
      <L num={49}>{tx('    ')}{p('location')}   {tx(': ')} {s('"Pakistan (Remote)"')}{tx(',')}</L>
      <L num={50}>{tx('    ')}{p('achievements')}{tx(': ')} {br('[')}</L>
      <L num={51}>{tx('      ')} {s('"50+ AI/ML projects with 5-star ratings"')}{tx(',')}</L>
      <L num={52}>{tx('      ')} {s('"100% client satisfaction on all deliverables"')}{tx(',')}</L>
      <L num={53}>{tx('      ')} {s('"15% faster delivery than industry average"')}{tx(',')}</L>
      <L num={54}>{tx('    ')}{br(']')}{tx(',')}</L>
      <L num={55}>{tx('    ')}{p('stack')}      {tx(': ')} {br('[')}{s('"Python"')}{tx(', ')}{s('"ML"')}{tx(', ')}{s('"MLOps"')}{tx(', ')}{s('"Data Pipelines"')}{br(']')}{tx(',')}</L>
      <L num={56}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={57} />
      <L num={58}>{tx('  ')}{c('// ── Dispo Genius ─────────────────────')}</L>
      <L num={59}>{tx('  ')}{br('{')}</L>
      <L num={60}>{tx('    ')}{p('company')}    {tx(': ')} {s('"Dispo Genius"')}{tx(',')}</L>
      <L num={61}>{tx('    ')}{p('role')}       {tx(': ')} {s('"AI Researcher"')}{tx(',')}</L>
      <L num={62}>{tx('    ')}{p('period')}     {tx(': ')} {s('"May 2025 — Jun 2025"')}{tx(',')}</L>
      <L num={63}>{tx('    ')}{p('location')}   {tx(': ')} {s('"United States (Remote)"')}{tx(',')}</L>
      <L num={64}>{tx('    ')}{p('achievements')}{tx(': ')} {br('[')}</L>
      <L num={65}>{tx('      ')} {s('"AI services for real estate applications"')}{tx(',')}</L>
      <L num={66}>{tx('      ')} {s('"30% increase in client engagement"')}{tx(',')}</L>
      <L num={67}>{tx('    ')}{br(']')}{tx(',')}</L>
      <L num={68}>{tx('    ')}{p('stack')}      {tx(': ')} {br('[')}{s('"Python"')}{tx(', ')}{s('"AI/ML"')}{tx(', ')}{s('"FastAPI"')}{tx(', ')}{s('"Real Estate Tech"')}{br(']')}{tx(',')}</L>
      <L num={69}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={70} />
      <L num={71}>{tx('  ')}{c('// ── Education ────────────────────────')}</L>
      <L num={72}>{tx('  ')}{c('// ─────────────────────────────────────')}</L>
      <L num={73} />
      <L num={74}>{br(']')}</L>
      <L num={75} />
      <L num={76}>{k('const')} {v('education')} {tx('= ')} {br('{')}</L>
      <L num={77}>{tx('  ')}{p('degree')}     {tx(': ')} {s('"BS Software Engineering"')}{tx(',')}</L>
      <L num={78}>{tx('  ')}{p('institution')}{tx(': ')} {s('"PUCIT — Punjab University College of IT"')}{tx(',')}</L>
      <L num={79}>{tx('  ')}{p('status')}     {tx(': ')} {s('"Graduate 2023"')}{tx(',')}</L>
      <L num={80}>{tx('  ')}{p('gpa')}        {tx(': ')} {n('3.8')}{tx(',')}</L>
      <L num={81}>{br('}')}</L>
      <L num={82} />
      <L num={83}>{k('export')} {br('{')}{v(' experience')}{tx(', ')}{v('education ')} {br('}')}</L>
      <L num={84} />
    </div>
  )
}
