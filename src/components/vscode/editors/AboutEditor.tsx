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

interface LineProps { num: number; children?: React.ReactNode }
const L = ({ num, children }: LineProps) => (
  <div className="flex group hover:bg-[#2a2d2e]/40 min-h-[21px] leading-[21px]">
    <span className="select-none w-12 text-right pr-5 text-[13px] flex-shrink-0 font-mono" style={{ color: C.linenum }}>{num}</span>
    <span className="text-[13px] font-mono whitespace-pre">{children ?? ' '}</span>
  </div>
)

export function AboutEditor() {
  return (
    <div className="py-2">
      <L num={1}>{c('// Profile: Ali Raza')}</L>
      <L num={2}>{c('// Senior AI/ML Engineer | Data Science & MLOps')}</L>
      <L num={3} />
      <L num={4}>{k('interface')} {ty('Developer')} {br('{')}</L>
      <L num={5}>{tx('  ')}{p('fullName')}   {tx(': ')} {ty('string')}</L>
      <L num={6}>{tx('  ')}{p('title')}      {tx(': ')} {ty('string')}</L>
      <L num={7}>{tx('  ')}{p('education')}  {tx(': ')} {ty('Education')}</L>
      <L num={8}>{tx('  ')}{p('bio')}        {tx(': ')} {ty('string[]')}</L>
      <L num={9}>{tx('  ')}{p('interests')}  {tx(': ')} {ty('string[]')}</L>
      <L num={10}>{br('}')}</L>
      <L num={11} />
      <L num={12}>{k('interface')} {ty('Education')} {br('{')}</L>
      <L num={13}>{tx('  ')}{p('degree')}     {tx(': ')} {ty('string')}</L>
      <L num={14}>{tx('  ')}{p('institution')}{tx(': ')} {ty('string')}</L>
      <L num={15}>{tx('  ')}{p('year')}       {tx(': ')} {ty('number')}</L>
      <L num={16}>{br('}')}</L>
      <L num={17} />
      <L num={18}>{c('// ──────────────────────────────────────────')}</L>
      <L num={19}>{c('// DEVELOPER PROFILE')}</L>
      <L num={20}>{c('// ──────────────────────────────────────────')}</L>
      <L num={21} />
      <L num={22}>{k('const')} {v('profile')}{tx(': ')}{ty('Developer')} {tx('= ')} {br('{')}</L>
      <L num={23}>{tx('  ')}{p('fullName')}{tx(': ')} {s('"Ali Raza"')}{tx(',')}</L>
      <L num={24}>{tx('  ')}{p('title')}   {tx(': ')} {s('"Senior AI/ML Engineer"')}{tx(',')}</L>
      <L num={25} />
      <L num={26}>{tx('  ')}{p('education')}{tx(': ')} {br('{')}</L>
      <L num={27}>{tx('    ')}{p('degree')}     {tx(': ')} {s('"BS Software Engineering"')}{tx(',')}</L>
      <L num={28}>{tx('    ')}{p('institution')}{tx(': ')} {s('"PUCIT (Punjab University College of IT)"')}{tx(',')}</L>
      <L num={29}>{tx('    ')}{p('year')}       {tx(': ')} <span style={{ color: C.number }}>2023</span>{tx(',')}</L>
      <L num={30}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={31} />
      <L num={32}>{tx('  ')}{p('bio')}{tx(': ')} {br('[')}</L>
      <L num={33}>{tx('    ')} {s('"End-to-end ML system builder & deployer"')}{tx(',')}</L>
      <L num={34}>{tx('    ')} {s('"Production AI deployment specialist"')}{tx(',')}</L>
      <L num={35}>{tx('    ')} {s('"Data pipeline architect & MLOps practitioner"')}{tx(',')}</L>
      <L num={36}>{tx('    ')} {s('"Experienced in NLP, CV, and LLMs"')}{tx(',')}</L>
      <L num={37}>{tx('    ')} {s('"Global freelancer on Upwork — Top Rated"')}{tx(',')}</L>
      <L num={38}>{tx('  ')}{br(']')}{tx(',')}</L>
      <L num={39} />
      <L num={40}>{tx('  ')}{p('location')}{tx(':   ')} {s('"Pakistan"')}{tx(',')}</L>
      <L num={41}>{tx('  ')}{p('languages')}{tx(':  ')} {br('[')}{s('"Urdu"')}{tx(', ')}{s('"English"')}{br(']')}{tx(',')}</L>
      <L num={42}>{tx('  ')}{p('workStatus')}{tx(': ')} {s('"Available for projects ✅"')}{tx(',')}</L>
      <L num={43}>{tx('  ')}{p('upworkRating')}{tx(': ')} {s('"Top Rated — 100% Job Success Score"')}{tx(',')}</L>
      <L num={44} />
      <L num={45}>{tx('  ')}{p('interests')}{tx(': ')} {br('[')}</L>
      <L num={46}>{tx('    ')} {s('"Machine Learning Research"')}{tx(',')}</L>
      <L num={47}>{tx('    ')} {s('"Open Source Contributions"')}{tx(',')}</L>
      <L num={48}>{tx('    ')} {s('"AI for Healthcare & Real Estate"')}{tx(',')}</L>
      <L num={49}>{tx('    ')} {s('"Autonomous & Intelligent Systems"')}{tx(',')}</L>
      <L num={50}>{tx('  ')}{br(']')}{tx(',')}</L>
      <L num={51}>{br('}')}</L>
      <L num={52} />
      <L num={53}>{k('export default')} {v('profile')}</L>
      <L num={54} />
    </div>
  )
}
