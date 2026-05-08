'use client'

import React, { useState } from 'react'

const socials = [
  { label: 'Email',    value: 'ali.raza@gmail.com',        href: 'mailto:ali.raza@gmail.com',               icon: '📧', color: '#007acc' },
  { label: 'WhatsApp', value: '+92 312 6912440',            href: 'https://wa.me/923126912440',              icon: '💬', color: '#25d366' },
  { label: 'Upwork',   value: 'upwork.com/fl/ali-raza-ml', href: 'https://upwork.com/fl/ali-raza-ml',       icon: '💼', color: '#3fb950' },
  { label: 'LinkedIn', value: 'linkedin.com/in/ali-raza',  href: 'https://linkedin.com/in/ali-raza',        icon: '🔗', color: '#569cd6' },
  { label: 'GitHub',   value: 'github.com/aliraza',        href: 'https://github.com/aliraza',              icon: '🐱', color: '#cccccc' },
]

export function ContactEditor() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.open(`mailto:ali.raza@gmail.com?subject=${subject}&body=${body}`)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="p-6 space-y-7" style={{ color: '#d4d4d4' }}>

      {/* ── Availability Banner ── */}
      <div
        className="flex items-center gap-3 p-4 rounded-xl"
        style={{ background: 'rgba(63,185,80,0.08)', border: '1px solid rgba(63,185,80,0.3)' }}
      >
        <span className="text-2xl">✅</span>
        <div>
          <div className="text-sm font-semibold" style={{ color: '#3fb950' }}>Available for New Projects</div>
          <div className="text-xs mt-0.5" style={{ color: '#858585' }}>
            Response time &lt; 24 hours · PKT (UTC+5) · Remote / Contract / Full-time
          </div>
        </div>
      </div>

      {/* ── Social Links ── */}
      <div>
        <h3 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#858585' }}>
          Quick Contact
        </h3>
        <div className="space-y-2">
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg transition-all hover:scale-[1.01]"
              style={{ background: '#252526', border: '1px solid #3e3e42', textDecoration: 'none' }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: `${s.color}18`, border: `1px solid ${s.color}44` }}
              >
                {s.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold" style={{ color: s.color }}>{s.label}</div>
                <div className="text-xs truncate mt-0.5" style={{ color: '#858585' }}>{s.value}</div>
              </div>
              <span className="text-xs flex-shrink-0" style={{ color: '#6c6c6c' }}>↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* ── Contact Form ── */}
      <div>
        <h3 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#858585' }}>
          Send a Message
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs mb-1" style={{ color: '#858585' }}>Your Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="John Smith"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none focus:ring-1"
                style={{
                  background: '#2d2d2d',
                  border: '1px solid #3e3e42',
                  color: '#d4d4d4',
                  fontFamily: 'inherit',
                }}
              />
            </div>
            <div>
              <label className="block text-xs mb-1" style={{ color: '#858585' }}>Your Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{
                  background: '#2d2d2d',
                  border: '1px solid #3e3e42',
                  color: '#d4d4d4',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#858585' }}>Message</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              placeholder="Tell me about your project..."
              className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
              style={{
                background: '#2d2d2d',
                border: '1px solid #3e3e42',
                color: '#d4d4d4',
                fontFamily: 'inherit',
              }}
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.98]"
            style={{ background: sent ? '#2ea043' : '#007acc', color: '#fff' }}
          >
            {sent ? '✅ Opening your mail app...' : '📨 Send Message'}
          </button>
        </form>
      </div>

    </div>
  )
}
