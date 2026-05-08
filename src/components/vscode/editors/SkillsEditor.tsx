'use client'

import React from 'react'
import { SkillsBall } from '../SkillsBall'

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
const n = (t: string) => <span style={{ color: C.number }}>{t}</span>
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

export function SkillsEditor() {
  return (
    <div className="py-2">

      {/* ── Interactive Skills Ball ─────────────────────────────────────── */}
      <div
        className="flex flex-col items-center py-6 mb-2"
        style={{ borderBottom: '1px solid #3e3e42', background: 'linear-gradient(180deg, #1a1a2e 0%, #1e1e1e 100%)' }}
      >
        <div className="text-[11px] font-mono mb-1" style={{ color: '#6a9955' }}>
          {'// Interactive Skills Sphere — drag to rotate'}
        </div>
        <div className="text-[10px] font-mono mb-4" style={{ color: '#4e4e4e' }}>
          {'// Powered by: 3D tag cloud | mouse & touch support'}
        </div>
        <SkillsBall />
      </div>

      <L num={1}>{c('// Skills & Technologies — Ali Raza')}</L>
      <L num={2}>{c('// Last updated: 2025')}</L>
      <L num={3} />
      <L num={4}>{k('type')} {ty('SkillLevel')} {tx('= ')}{s('"beginner"')} {tx('| ')}{s('"intermediate"')} {tx('| ')}{s('"advanced"')} {tx('| ')}{s('"expert"')}</L>
      <L num={5} />
      <L num={6}>{k('interface')} {ty('Skill')} {br('{')}</L>
      <L num={7}>{tx('  ')}{p('name')}      {tx(': ')} {ty('string')}</L>
      <L num={8}>{tx('  ')}{p('level')}     {tx(': ')} {ty('SkillLevel')}</L>
      <L num={9}>{tx('  ')}{p('years')}     {tx(': ')} {ty('number')}</L>
      <L num={10}>{br('}')}</L>
      <L num={11} />
      <L num={12}>{c('// ── Programming Languages ──────────────')}</L>
      <L num={13}>{k('const')} {v('languages')}{tx(': ')}{ty('Skill[]')} {tx('= ')} {br('[')}</L>
      <L num={14}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Python"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={15}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"SQL"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={16}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"R"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={17}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Bash"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={18}>{br(']')}</L>
      <L num={19} />
      <L num={20}>{c('// ── ML Frameworks & Libraries ───────────')}</L>
      <L num={21}>{k('const')} {v('mlFrameworks')}{tx(': ')}{ty('Skill[]')} {tx('= ')} {br('[')}</L>
      <L num={22}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"PyTorch"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={23}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"TensorFlow"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={24}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Scikit-learn"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={25}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Hugging Face"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={26}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"XGBoost"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={27}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"FastAPI"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={28}>{br(']')}</L>
      <L num={29} />
      <L num={30}>{c('// ── Databases ───────────────────────────')}</L>
      <L num={31}>{k('const')} {v('databases')}{tx(': ')}{ty('Skill[]')} {tx('= ')} {br('[')}</L>
      <L num={32}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"PostgreSQL"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={33}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"MongoDB"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={34}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"MySQL"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={35}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Vector Databases"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('2')}{br('}')}{tx(',')}</L>
      <L num={36}>{br(']')}</L>
      <L num={37} />
      <L num={38}>{c('// ── MLOps & DevOps Tools ─────────────────')}</L>
      <L num={39}>{k('const')} {v('mlopsTools')}{tx(': ')}{ty('Skill[]')} {tx('= ')} {br('[')}</L>
      <L num={40}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Docker"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={41}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"MLflow"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={42}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Airflow"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={43}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Kubernetes"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('2')}{br('}')}{tx(',')}</L>
      <L num={44}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"AWS"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={45}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Git"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={46}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"DVC"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('2')}{br('}')}{tx(',')}</L>
      <L num={47}>{br(']')}</L>
      <L num={48} />
      <L num={49}>{c('// ── AI Specializations ───────────────────')}</L>
      <L num={50}>{k('const')} {v('aiAreas')}{tx(': ')}{ty('Skill[]')} {tx('= ')} {br('[')}</L>
      <L num={51}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Machine Learning"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={52}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Deep Learning"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={53}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"NLP"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={54}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Computer Vision"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={55}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"LLMs & Generative AI"')}{tx(', ')}{p('level')}{tx(': ')}{s('"advanced"')}{tx(', ')}{p('years')}{tx(': ')}{n('3')}{br('}')}{tx(',')}</L>
      <L num={56}>{tx('  ')} {br('{')}{p('name')}{tx(': ')}{s('"Feature Engineering"')}{tx(', ')}{p('level')}{tx(': ')}{s('"expert"')}{tx(', ')}{p('years')}{tx(': ')}{n('4')}{br('}')}{tx(',')}</L>
      <L num={57}>{br(']')}</L>
      <L num={58} />
      <L num={59}>{k('export')} {br('{')}{v(' languages')}{tx(', ')}{v('mlFrameworks')}{tx(', ')}{v('databases')}{tx(', ')}{v('mlopsTools')}{tx(', ')}{v('aiAreas ')} {br('}')}</L>
      <L num={60} />
    </div>
  )
}
