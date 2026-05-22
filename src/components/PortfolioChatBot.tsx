'use client'

import React, { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'bot'
  text: string
  timestamp: Date
}

// ──────────────────────────────────────────────────────────────────────────────
// Knowledge base — keyword → answer mappings
// ──────────────────────────────────────────────────────────────────────────────
const KB: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'howdy', 'greet'],
    answer: "Hi there! 👋 I'm Ali's portfolio assistant. Ask me anything about Ali Raza — his skills, experience, projects, or how to contact him!",
  },
  {
    keywords: ['who', 'about', 'introduce', 'tell me', 'ali raza'],
    answer:
      "Ali Raza is a **Senior AI/ML Engineer** based in Pakistan 🇵🇰. He is a Top Rated freelancer on Upwork with a 100% Job Success Rate, specialising in end-to-end machine-learning systems, MLOps, NLP, Computer Vision, and Generative AI. He's also CEO of TechSolutions.",
  },
  {
    keywords: ['skill', 'tech', 'stack', 'language', 'framework', 'tool', 'python', 'pytorch', 'tensorflow'],
    answer:
      "Ali's core stack includes:\n• **Languages:** Python, TypeScript, SQL\n• **ML/DL:** PyTorch, TensorFlow, Scikit-learn, Hugging Face, LangChain\n• **Data:** PostgreSQL, MongoDB, Pandas, NumPy\n• **MLOps:** Docker, MLflow, AWS, GCP, FastAPI\n• **AI Areas:** LLMs, RAG, Computer Vision, NLP, Predictive Analytics",
  },
  {
    keywords: ['project', 'work', 'portfolio', 'built', 'made', 'healthcare', 'real estate', 'inventory', 'nlp', 'vision'],
    answer:
      "Key projects include:\n• 🏥 **Healthcare Predictive Analytics** — patient outcome model (94%+ accuracy)\n• 🏠 **Real Estate AI Lead Intelligence** — automated lead scoring & qualification\n• 🚗 **Inventory Demand Forecasting (Automotive)**\n• 📝 **NLP Text Classification Pipeline**\n• 👁 **Computer Vision Quality Inspector**\n\nAll 50+ projects maintain 5-star ratings on Upwork.",
  },
  {
    keywords: ['experience', 'job', 'company', 'work history', 'career', 'partsnord', 'techsolutions', 'upwork'],
    answer:
      "Ali's experience:\n• **Partsnord Europe AB** — Senior AI/ML Engineer\n• **TechSolutions** — CEO & Lead AI Engineer\n• **Upwork (Freelance)** — 50+ projects, 100% Job Success, Top Rated\n\nHe has **3+ years** of professional ML engineering experience.",
  },
  {
    keywords: ['education', 'degree', 'study', 'university', 'pucit', 'gpa', 'software engineering'],
    answer:
      "Ali holds a **BS in Software Engineering** from PUCIT (Punjab University College of Information Technology) with a GPA of 3.8. He specialises in AI, ML, and data science.",
  },
  {
    keywords: ['contact', 'email', 'reach', 'hire', 'available', 'phone'],
    answer:
      "You can reach Ali at:\n• 📧 **Email:** ali.raza@gmail.com\n• 📱 **Phone:** +92 312 6912440\n• 💼 **Upwork:** upwork.com/fl/ali-raza-ml\n• 🔗 **LinkedIn:** linkedin.com/in/ali-raza\n• 🐙 **GitHub:** github.com/aliraza\n\nHe's currently **available** for new projects!",
  },
  {
    keywords: ['upwork', 'freelance', 'rate', 'rating', 'job success'],
    answer:
      "On Upwork, Ali is a **Top Rated** freelancer with a **100% Job Success Rate**. He has completed **50+ AI/ML projects** and maintains 5-star ratings across all his work.",
  },
  {
    keywords: ['location', 'country', 'where', 'pakistan', 'timezone'],
    answer:
      "Ali is based in **Pakistan 🇵🇰** (Timezone: PKT, UTC+5). He works with global clients across all time zones.",
  },
  {
    keywords: ['service', 'offer', 'provide', 'do you do', 'specializ'],
    answer:
      "Ali offers:\n• 🤖 End-to-end ML model development & deployment\n• 📊 Data pipelines & predictive analytics\n• 🧠 LLM fine-tuning & AI automation\n• 👁 Computer Vision systems\n• 🔄 MLOps & production monitoring\n• 💬 NLP & text intelligence\n• ☁️ Cloud ML on AWS / GCP",
  },
  {
    keywords: ['resume', 'cv', 'download'],
    answer: "You can download Ali's resume directly from the portfolio — look for the **Resume** button or visit the About section. It's always kept up to date!",
  },
  {
    keywords: ['price', 'cost', 'rate', 'charge', 'fee', 'hourly'],
    answer:
      "For project quotes and pricing, please contact Ali directly:\n📧 ali.raza@gmail.com\n💼 Upwork: upwork.com/fl/ali-raza-ml\n\nRates vary depending on project scope, complexity, and timeline.",
  },
  {
    keywords: ['llm', 'gpt', 'openai', 'generative', 'chatgpt', 'llama', 'mistral', 'rag', 'langchain'],
    answer:
      "Ali has deep expertise in **Generative AI & LLMs**, including:\n• Fine-tuning LLMs (Llama, Mistral, GPT)\n• RAG (Retrieval-Augmented Generation) systems\n• LangChain / LlamaIndex pipelines\n• Prompt engineering & AI agent design\n• Production LLM deployment & monitoring",
  },
  {
    keywords: ['mlops', 'deploy', 'production', 'docker', 'kubernetes', 'aws', 'cloud'],
    answer:
      "Ali is experienced in **MLOps & production deployment**:\n• Docker & container orchestration\n• AWS SageMaker, GCP Vertex AI\n• MLflow for experiment tracking\n• FastAPI for ML model serving\n• CI/CD pipelines for ML systems",
  },
  {
    keywords: ['thanks', 'thank you', 'bye', 'goodbye', 'great', 'awesome', 'cool'],
    answer: "You're welcome! 😊 Feel free to ask anything else, or reach out to Ali directly at ali.raza@gmail.com. Have a great day! 🚀",
  },
]

const SUGGESTIONS = [
  "Who is Ali Raza?",
  "What are his skills?",
  "Show me his projects",
  "How to contact him?",
  "What services does he offer?",
]

function getBotResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const entry of KB) {
    if (entry.keywords.some(kw => lower.includes(kw))) {
      return entry.answer
    }
  }
  return "I'm not sure about that, but I'm happy to help! Try asking about Ali's **skills**, **projects**, **experience**, **education**, or how to **contact** him. 💡"
}

// Render markdown-like bold (**text**) and newlines
function renderText(text: string) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g)
    return (
      <span key={i}>
        {parts.map((part, j) =>
          part.startsWith('**') && part.endsWith('**')
            ? <strong key={j} style={{ color: '#4ec9b0' }}>{part.slice(2, -2)}</strong>
            : <span key={j}>{part}</span>
        )}
        {i < text.split('\n').length - 1 && <br />}
      </span>
    )
  })
}

export function PortfolioChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: "👋 Hi! I'm Ali's AI assistant. Ask me anything about his skills, projects, experience, or how to contact him!",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      inputRef.current?.focus()
    }
  }, [open, messages])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { role: 'user', text: text.trim(), timestamp: new Date() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const botMsg: Message = {
        role: 'bot',
        text: getBotResponse(text),
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, botMsg])
      setTyping(false)
    }, 600)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  return (
    <>
      {/* Chat window */}
      {open && (
        <div
          className="fixed z-[200] flex flex-col overflow-hidden"
          style={{
            bottom: '70px',
            right: '16px',
            width: '340px',
            height: '480px',
            background: '#1e1e1e',
            border: '1px solid #3e3e42',
            borderRadius: '8px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            fontFamily: "'JetBrains Mono','Fira Code',monospace",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-2.5 flex-shrink-0"
            style={{
              background: '#007acc',
              borderRadius: '8px 8px 0 0',
            }}
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0" style={{ border: '2px solid rgba(255,255,255,0.4)' }}>
                <img src="/images/ali-raza.png" alt="Ali" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="text-[13px] font-semibold text-white leading-none">Ali's Assistant</div>
                <div className="text-[10px] text-white/70 mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  Online
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/20 transition-colors text-white text-lg leading-none"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3" style={{ scrollbarWidth: 'thin', scrollbarColor: '#3e3e42 transparent' }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'bot' && (
                  <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 mr-2 mt-0.5" style={{ border: '1px solid #3e3e42' }}>
                    <img src="/images/ali-raza.png" alt="Bot" className="w-full h-full object-contain" />
                  </div>
                )}
                <div
                  className="max-w-[80%] px-3 py-2 rounded-lg text-[12px] leading-relaxed"
                  style={{
                    background: msg.role === 'user' ? '#007acc' : '#252526',
                    color: msg.role === 'user' ? '#ffffff' : '#cccccc',
                    borderRadius: msg.role === 'user' ? '12px 12px 2px 12px' : '2px 12px 12px 12px',
                    border: msg.role === 'bot' ? '1px solid #3e3e42' : 'none',
                  }}
                >
                  {renderText(msg.text)}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 mr-2 mt-0.5" style={{ border: '1px solid #3e3e42' }}>
                  <img src="/images/ali-raza.png" alt="Bot" className="w-full h-full object-contain" />
                </div>
                <div
                  className="px-3 py-2 rounded-lg flex items-center gap-1"
                  style={{ background: '#252526', border: '1px solid #3e3e42', borderRadius: '2px 12px 12px 12px' }}
                >
                  {[0, 1, 2].map(d => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 rounded-full inline-block"
                      style={{
                        background: '#858585',
                        animation: 'chatbotDot 1.2s infinite',
                        animationDelay: `${d * 0.2}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions (shown when only 1 message) */}
          {messages.length === 1 && (
            <div className="flex-shrink-0 px-3 pb-2 flex flex-wrap gap-1">
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-[10px] px-2 py-1 rounded-full transition-colors hover:opacity-80"
                  style={{ background: 'rgba(0,122,204,0.15)', color: '#9cdcfe', border: '1px solid rgba(0,122,204,0.35)' }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div
            className="flex items-center gap-2 px-3 py-2 flex-shrink-0"
            style={{ borderTop: '1px solid #3e3e42', background: '#1e1e1e' }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              className="flex-1 bg-transparent outline-none text-[12px]"
              style={{ color: '#cccccc' }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim()}
              className="w-7 h-7 flex items-center justify-center rounded transition-colors flex-shrink-0"
              style={{
                background: input.trim() ? '#007acc' : 'transparent',
                color: input.trim() ? '#fff' : '#858585',
                border: '1px solid ' + (input.trim() ? '#007acc' : '#3e3e42'),
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen(v => !v)}
        className="fixed z-[200] flex items-center gap-2 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95"
        style={{
          bottom: '16px',
          right: '16px',
          background: open ? '#007acc' : 'linear-gradient(135deg, #007acc, #4ec9b0)',
          padding: '10px 16px',
          color: '#fff',
          boxShadow: '0 8px 24px rgba(0,122,204,0.5)',
          fontFamily: "'JetBrains Mono',monospace",
        }}
        title={open ? 'Close chat' : 'Chat with Ali\'s assistant'}
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        ) : (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
              <path d="M8 9h8v2H8zm0-3h8v2H8zm0 6h5v2H8z" />
            </svg>
            <span className="text-[12px] font-semibold">Ask Ali</span>
          </>
        )}
      </button>

      {/* Keyframe for typing dots */}
      <style>{`
        @keyframes chatbotDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </>
  )
}
