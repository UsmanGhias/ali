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

export function ProjectsEditor() {
  return (
    <div className="py-2">
      <L num={1}>{c('// Projects — Ali Raza')}</L>
      <L num={2}>{c('// Production-grade AI/ML systems delivered for global clients')}</L>
      <L num={3} />
      <L num={4}>{k('interface')} {ty('Project')} {br('{')}</L>
      <L num={5}>{tx('  ')}{p('title')}      {tx(': ')} {ty('string')}</L>
      <L num={6}>{tx('  ')}{p('description')}{tx(': ')} {ty('string')}</L>
      <L num={7}>{tx('  ')}{p('stack')}      {tx(': ')} {ty('string[]')}</L>
      <L num={8}>{tx('  ')}{p('metrics')}    {tx(': ')} {ty('Record<string, string>')}</L>
      <L num={9}>{tx('  ')}{p('status')}     {tx(': ')} {s('"completed"')} {tx('| ')} {s('"ongoing"')}</L>
      <L num={10}>{br('}')}</L>
      <L num={11} />
      <L num={12}>{k('const')} {v('projects')}{tx(': ')}{ty('Project[]')} {tx('= ')} {br('[')}</L>
      <L num={13} />
      <L num={14}>{tx('  ')}{c('// ── Project 1 ────────────────────────')}</L>
      <L num={15}>{tx('  ')}{br('{')}</L>
      <L num={16}>{tx('    ')}{p('title')}{tx(': ')} {s('"Healthcare Predictive Analytics Platform"')}{tx(',')}</L>
      <L num={17}>{tx('    ')}{p('client')}{tx(': ')} {s('"Multiple Healthcare Providers"')}{tx(',')}</L>
      <L num={18}>{tx('    ')}{p('description')}{tx(': ')} {s('"Patient flow forecasting & resource planning"')}{tx(',')}</L>
      <L num={19}>{tx('    ')}{p('stack')}{tx(': ')} {br('[')}</L>
      <L num={20}>{tx('      ')} {s('"Python"')}{tx(', ')}{s('"PyTorch"')}{tx(', ')}{s('"PostgreSQL"')}{tx(', ')}</L>
      <L num={21}>{tx('      ')} {s('"FastAPI"')}{tx(', ')}{s('"MLflow"')}{tx(', ')}{s('"Docker"')}</L>
      <L num={22}>{tx('    ')}{br(']')}{tx(',')}</L>
      <L num={23}>{tx('    ')}{p('metrics')}{tx(': ')} {br('{')}</L>
      <L num={24}>{tx('      ')}{p('uptime')}{tx(': ')} {s('"99.9%"')}{tx(', ')}{p('users')}{tx(': ')} {n('500')}{tx(', ')}{p('satisfaction')}{tx(': ')} {n('4.8')}{tx('/')}{n('5')}</L>
      <L num={25}>{tx('    ')}{br('}')}{tx(',')}</L>
      <L num={26}>{tx('    ')}{p('status')}{tx(': ')} {s('"completed"')}{tx(',')}</L>
      <L num={27}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={28} />
      <L num={29}>{tx('  ')}{c('// ── Project 2 ────────────────────────')}</L>
      <L num={30}>{tx('  ')}{br('{')}</L>
      <L num={31}>{tx('    ')}{p('title')}{tx(': ')} {s('"Real Estate AI — Lead Intelligence System"')}{tx(',')}</L>
      <L num={32}>{tx('    ')}{p('client')}{tx(': ')} {s('"Dispo Genius, USA"')}{tx(',')}</L>
      <L num={33}>{tx('    ')}{p('description')}{tx(': ')} {s('"AI-powered real estate automation platform"')}{tx(',')}</L>
      <L num={34}>{tx('    ')}{p('stack')}{tx(': ')} {br('[')}{s('"Python"')}{tx(', ')}{s('"AI/ML"')}{tx(', ')}{s('"FastAPI"')}{tx(', ')}{s('"Property Management"')}{br(']')}{tx(',')}</L>
      <L num={35}>{tx('    ')}{p('metrics')}{tx(': ')} {br('{')}{p('clientEngagement')}{tx(': ')} {s('"30% increase"')}{br('}')}{tx(',')}</L>
      <L num={36}>{tx('    ')}{p('status')}{tx(': ')} {s('"completed"')}{tx(',')}</L>
      <L num={37}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={38} />
      <L num={39}>{tx('  ')}{c('// ── Project 3 ────────────────────────')}</L>
      <L num={40}>{tx('  ')}{br('{')}</L>
      <L num={41}>{tx('    ')}{p('title')}{tx(': ')} {s('"Inventory Demand Forecasting — Automotive"')}{tx(',')}</L>
      <L num={42}>{tx('    ')}{p('client')}{tx(': ')} {s('"Partsnord Europe AB"')}{tx(',')}</L>
      <L num={43}>{tx('    ')}{p('description')}{tx(': ')} {s('"Time-series forecasting for automotive parts"')}{tx(',')}</L>
      <L num={44}>{tx('    ')}{p('stack')}{tx(': ')} {br('[')}{s('"Python"')}{tx(', ')}{s('"Time Series"')}{tx(', ')}{s('"PyTorch"')}{tx(', ')}{s('"MLOps"')}{br(']')}{tx(',')}</L>
      <L num={45}>{tx('    ')}{p('status')}{tx(': ')} {s('"ongoing"')}{tx(',')}</L>
      <L num={46}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={47} />
      <L num={48}>{tx('  ')}{c('// ── Project 4 ────────────────────────')}</L>
      <L num={49}>{tx('  ')}{br('{')}</L>
      <L num={50}>{tx('    ')}{p('title')}{tx(': ')} {s('"NLP Text Classification Pipeline"')}{tx(',')}</L>
      <L num={51}>{tx('    ')}{p('description')}{tx(': ')} {s('"Multi-class document classification system"')}{tx(',')}</L>
      <L num={52}>{tx('    ')}{p('stack')}{tx(': ')} {br('[')}{s('"Python"')}{tx(', ')}{s('"Hugging Face"')}{tx(', ')}{s('"Transformers"')}{tx(', ')}{s('"FastAPI"')}{br(']')}{tx(',')}</L>
      <L num={53}>{tx('    ')}{p('metrics')}{tx(': ')} {br('{')}{p('accuracy')}{tx(': ')} {s('"94.2%"')}{tx(', ')}{p('latency')}{tx(': ')} {s('"< 100ms"')}{br('}')}{tx(',')}</L>
      <L num={54}>{tx('    ')}{p('status')}{tx(': ')} {s('"completed"')}{tx(',')}</L>
      <L num={55}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={56} />
      <L num={57}>{tx('  ')}{c('// ── Project 5 ────────────────────────')}</L>
      <L num={58}>{tx('  ')}{br('{')}</L>
      <L num={59}>{tx('    ')}{p('title')}{tx(': ')} {s('"Computer Vision Quality Inspector"')}{tx(',')}</L>
      <L num={60}>{tx('    ')}{p('description')}{tx(': ')} {s('"Automated defect detection for manufacturing"')}{tx(',')}</L>
      <L num={61}>{tx('    ')}{p('stack')}{tx(': ')} {br('[')}{s('"Python"')}{tx(', ')}{s('"PyTorch"')}{tx(', ')}{s('"OpenCV"')}{tx(', ')}{s('"Docker"')}{br(']')}{tx(',')}</L>
      <L num={62}>{tx('    ')}{p('metrics')}{tx(': ')} {br('{')}{p('precision')}{tx(': ')} {s('"97.8%"')}{tx(', ')}{p('recallRate')}{tx(': ')} {s('"96.5%"')}{br('}')}{tx(',')}</L>
      <L num={63}>{tx('    ')}{p('status')}{tx(': ')} {s('"completed"')}{tx(',')}</L>
      <L num={64}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={65} />
      <L num={66}>{br(']')}</L>
      <L num={67} />
      <L num={68}>{c('// Total: 50+ projects delivered across Healthcare, Finance,')}</L>
      <L num={69}>{c('//        Real Estate, E-commerce, Manufacturing, and more.')}</L>
      <L num={70} />
      <L num={71}>{k('export default')} {v('projects')}</L>
      <L num={72} />
    </div>
  )
}
