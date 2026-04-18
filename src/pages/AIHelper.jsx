import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/useToast.jsx'

const QUICK_PROMPTS = [
  { icon: '⟳', text: 'Explain useEffect in simple terms' },
  { icon: '⚡', text: 'How do I debounce a function in JS?' },
  { icon: '◈', text: 'Write a Python function to flatten a nested list' },
  { icon: '?',  text: 'Why does [] == false evaluate to true in JS?' },
  { icon: '↔', text: 'Difference between map and flatMap?' },
  { icon: '⊕',  text: 'How to securely store passwords in Node.js?' },
]

export default function AIHelper() {
  const { state } = useApp()
  const [prompt, setPrompt]     = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading]   = useState(false)
  const endRef = useRef(null)
  const { showToast, ToastEl } = useToast()

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, loading])

  async function ask(userPrompt) {
    const text = (userPrompt || prompt).trim()
    if (!text) return
    if (!state.apiKey) { showToast('Add Groq API key in Settings first', '⚙'); return }

    const userMsg = { role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    setPrompt('')
    setLoading(true)

    const history = [...messages, userMsg].map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content }))

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${state.apiKey}` },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'You are a concise, expert coding assistant. Use code blocks with language labels like ```javascript.' },
            ...history,
          ],
          max_tokens: 1024,
        }),
      })
      if (!res.ok) { const e = await res.json(); throw new Error(e.error?.message || `Error ${res.status}`) }
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.choices?.[0]?.message?.content || 'No response.' }])
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${err.message}`, error: true }])
    } finally { setLoading(false) }
  }

  function handleKey(e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) ask() }
  function copyCode(code) { navigator.clipboard.writeText(code); showToast('Copied to clipboard') }

  function parseMessage(content) {
    const parts = []; const regex = /```(\w+)?\n?([\s\S]*?)```/g; let last = 0, m
    while ((m = regex.exec(content)) !== null) {
      if (m.index > last) parts.push({ type: 'text', text: content.slice(last, m.index) })
      parts.push({ type: 'code', lang: m[1] || 'code', code: m[2].trim() })
      last = m.index + m[0].length
    }
    if (last < content.length) parts.push({ type: 'text', text: content.slice(last) })
    return parts
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {ToastEl}

      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">AI Code Helper</h1>
          <p className="page-sub">Powered by Groq · Llama 3.3 70B · Ctrl+Enter to send</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-green">● FREE</span>
          {messages.length > 0 && <button className="btn btn-ghost" onClick={() => setMessages([])}>Clear chat</button>}
        </div>
      </div>

      {/* Chat */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {messages.length === 0 && (
          <div className="fade-in">
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: 12 }}>Quick Prompts</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {QUICK_PROMPTS.map(q => (
                <button key={q.text} className="prompt-card" onClick={() => ask(q.text)}>
                  <span style={{ color: 'var(--gold)', fontFamily: "'JetBrains Mono', monospace", fontSize: 12, flexShrink: 0 }}>{q.icon}</span>
                  {q.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className="fade-in" style={{ display: 'flex', gap: 10, flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, background: msg.role === 'user' ? 'var(--gold)' : 'var(--surface)', border: '1px solid var(--border2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: msg.role === 'user' ? '#1A0E00' : 'var(--text3)' }}>
              {msg.role === 'user' ? 'U' : 'AI'}
            </div>
            <div style={{ maxWidth: '78%', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {msg.role === 'user' ? (
                <div className="bubble-user">{msg.content}</div>
              ) : (
                parseMessage(msg.content).map((part, j) =>
                  part.type === 'code' ? (
                    <div key={j} style={{ position: 'relative' }}>
                      <div className="code-block">
                        <span className="code-lang">{part.lang}</span>
                        <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{part.code}</pre>
                      </div>
                      <button onClick={() => copyCode(part.code)} style={{ position: 'absolute', top: 10, right: 10, background: 'var(--surface)', color: 'var(--gold)', border: '1px solid var(--border2)', borderRadius: 5, padding: '3px 10px', fontSize: 11, fontFamily: "'Inter', sans-serif", fontWeight: 600, cursor: 'pointer' }}>
                        Copy
                      </button>
                    </div>
                  ) : (
                    <div key={j} className="bubble-ai" style={{ color: msg.error ? 'var(--red)' : undefined }}>{part.text}</div>
                  )
                )
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="fade-in" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--surface)', border: '1px solid var(--border2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'var(--text3)' }}>AI</div>
            <div className="bubble-ai" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="loader"><span/><span/><span/></div>
              <span style={{ fontSize: 12, color: 'var(--text3)', fontFamily: "'JetBrains Mono', monospace" }}>thinking…</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '16px 32px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: 10 }}>
          <textarea
            className="input"
            style={{ border: 'none', background: 'transparent', outline: 'none', resize: 'none', minHeight: 44, maxHeight: 160, padding: '4px 2px', fontSize: 13.5, flex: 1 }}
            placeholder="Ask a coding question…  (Ctrl+Enter to send)"
            value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={handleKey} rows={2}
          />
          <button className="btn btn-primary" style={{ padding: '9px 20px', flexShrink: 0 }} onClick={() => ask()} disabled={loading || !prompt.trim()}>
            {loading ? '…' : 'Send →'}
          </button>
        </div>
        {!state.apiKey && (
          <div className="info-box" style={{ marginTop: 10 }}>
            <p style={{ fontSize: 12.5, color: 'var(--gold2)', fontWeight: 600, marginBottom: 4 }}>🔑 Get your FREE Groq API key</p>
            <p style={{ fontSize: 12, color: 'var(--text3)', fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.7 }}>
              1. Visit <strong style={{ color: 'var(--text2)' }}>console.groq.com</strong> → Sign up free<br/>
              2. Go to <strong style={{ color: 'var(--text2)' }}>API Keys</strong> → Create Key<br/>
              3. Paste in <strong style={{ color: 'var(--text2)' }}>Settings</strong> → Save
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
