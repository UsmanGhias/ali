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
  fn:       '#dcdcaa',
}

const k = (t: string) => <span style={{ color: C.keyword }}>{t}</span>
const s = (t: string) => <span style={{ color: C.string }}>{t}</span>
const c = (t: string) => <span style={{ color: C.comment }}>{t}</span>
const v = (t: string) => <span style={{ color: C.variable }}>{t}</span>
const ty = (t: string) => <span style={{ color: C.type }}>{t}</span>
const p = (t: string) => <span style={{ color: C.prop }}>{t}</span>
const br = (t: string) => <span style={{ color: C.bracket }}>{t}</span>
const tx = (t: string) => <span style={{ color: C.text }}>{t}</span>
const fn = (t: string) => <span style={{ color: C.fn }}>{t}</span>

interface LineProps { num: number; children?: React.ReactNode }
const L = ({ num, children }: LineProps) => (
  <div className="flex group hover:bg-[#2a2d2e]/40 min-h-[21px] leading-[21px]">
    <span className="select-none w-12 text-right pr-5 text-[13px] flex-shrink-0 font-mono" style={{ color: C.linenum }}>{num}</span>
    <span className="text-[13px] font-mono whitespace-pre">{children ?? ' '}</span>
  </div>
)

export function ContactEditor() {
  return (
    <div className="py-2">
      <L num={1}>{c('// Contact — Ali Raza')}</L>
      <L num={2}>{c('// Available for freelance & full-time AI/ML roles')}</L>
      <L num={3} />
      <L num={4}>{k('interface')} {ty('ContactInfo')} {br('{')}</L>
      <L num={5}>{tx('  ')}{p('email')}    {tx(': ')} {ty('string')}</L>
      <L num={6}>{tx('  ')}{p('phone')}    {tx(': ')} {ty('string')}</L>
      <L num={7}>{tx('  ')}{p('location')} {tx(': ')} {ty('string')}</L>
      <L num={8}>{tx('  ')}{p('socials')}  {tx(': ')} {ty('Record<string, string>')}</L>
      <L num={9}>{tx('  ')}{p('schedule')} {tx(': ')} {ty('Schedule')}</L>
      <L num={10}>{br('}')}</L>
      <L num={11} />
      <L num={12}>{k('const')} {v('contact')}{tx(': ')}{ty('ContactInfo')} {tx('= ')} {br('{')}</L>
      <L num={13}>{tx('  ')}{p('name')}    {tx(': ')} {s('"Ali Raza"')}{tx(',')}</L>
      <L num={14}>{tx('  ')}{p('email')}   {tx(': ')} {s('"ali.raza@gmail.com"')}{tx(',')}</L>
      <L num={15}>{tx('  ')}{p('phone')}   {tx(': ')} {s('"+92 312 6912440"')}{tx(',')}</L>
      <L num={16}>{tx('  ')}{p('whatsapp')}{tx(': ')} {s('"+92 312 6912440"')}{tx(',')}</L>
      <L num={17}>{tx('  ')}{p('location')}{tx(': ')} {s('"Pakistan 🇵🇰 (Open to Remote Worldwide)"')}{tx(',')}</L>
      <L num={18} />
      <L num={19}>{tx('  ')}{p('socials')}{tx(': ')} {br('{')}</L>
      <L num={20}>{tx('    ')}{p('github')}  {tx(': ')} {s('"github.com/aliraza"')}{tx(',')}</L>
      <L num={21}>{tx('    ')}{p('linkedin')}{tx(': ')} {s('"linkedin.com/in/ali-raza"')}{tx(',')}</L>
      <L num={22}>{tx('    ')}{p('upwork')}  {tx(': ')} {s('"upwork.com/fl/ali-raza-ml"')}{tx(',')}</L>
      <L num={23}>{tx('    ')}{p('website')} {tx(': ')} {s('"codcrafters.org"')}{tx(',')}</L>
      <L num={24}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={25} />
      <L num={26}>{tx('  ')}{p('schedule')}{tx(': ')} {br('{')}</L>
      <L num={27}>{tx('    ')}{p('availability')} {tx(': ')} {s('"Open to new projects"')}{tx(',')}</L>
      <L num={28}>{tx('    ')}{p('responseTime')} {tx(': ')} {s('"< 24 hours"')}{tx(',')}</L>
      <L num={29}>{tx('    ')}{p('timezone')}     {tx(': ')} {s('"PKT (UTC+5)"')}{tx(',')}</L>
      <L num={30}>{tx('    ')}{p('preferredWork')}{tx(': ')} {s('"Remote / Contract / Full-time"')}{tx(',')}</L>
      <L num={31}>{tx('  ')}{br('}')}{tx(',')}</L>
      <L num={32}>{br('}')}</L>
      <L num={33} />
      <L num={34}>{c('// ──────────────────────────────────────────')}</L>
      <L num={35}>{c('// SEND A MESSAGE')}</L>
      <L num={36}>{c('// ──────────────────────────────────────────')}</L>
      <L num={37} />
      <L num={38}>{k('async function')} {fn('sendMessage')} {br('(')}{v('message')}{tx(': ')}{ty('Message')}{br(')')} {tx(': ')}{ty('Promise<Response>')} {br('{')}</L>
      <L num={39}>{tx('  ')}{k('const')} {v('response')} {tx('= ')} {k('await')} {fn('fetch')}{br('(')}{s('"mailto:ali.raza@gmail.com"')}{tx(', ')}{br('{')}</L>
      <L num={40}>{tx('    ')}{p('method')}{tx(': ')} {s('"POST"')}{tx(',')}</L>
      <L num={41}>{tx('    ')}{p('body')}{tx(': ')} {ty('JSON')}{tx('.')}{fn('stringify')}{br('(')}{v('message')}{br(')')}{tx(',')}</L>
      <L num={42}>{tx('  ')}{br('}')}{br(')')}</L>
      <L num={43}>{tx('  ')}{k('return')} {v('response')}</L>
      <L num={44}>{br('}')}</L>
      <L num={45} />
      <L num={46}>{c('// Quick Contact Options:')}</L>
      <L num={47}>{c('// 📧  ali.raza@gmail.com')}</L>
      <L num={48}>{c('// 💬  WhatsApp: +92 312 6912440')}</L>
      <L num={49}>{c('// 💼  Upwork: upwork.com/fl/ali-raza-ml')}</L>
      <L num={50}>{c('// 🔗  LinkedIn: linkedin.com/in/ali-raza')}</L>
      <L num={51} />
      <L num={52}>{k('export default')} {v('contact')}</L>
      <L num={53} />
    </div>
  )
}
