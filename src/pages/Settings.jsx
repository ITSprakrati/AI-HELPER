import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/useToast.jsx'

export default function Settings() {
  const { state, dispatch } = useApp()
  const [showKey, setShowKey] = useState(false)
  const [apiKey, setApiKey]   = useState(state.apiKey || '')
  const [name, setName]       = useState(state.settings.name || 'Developer')
  const { showToast, ToastEl } = useToast()

  function save() {
    dispatch({ type: 'SET_API_KEY', payload: apiKey.trim() })
    dispatch({ type: 'UPDATE_SETTINGS', payload: { name: name.trim() || 'Developer' } })
    showToast('Settings saved')
  }

  function clearData() {
    if (!confirm('Delete ALL snippets and topics?')) return
    localStorage.removeItem('devworkspace_data'); window.location.reload()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {ToastEl}
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-sub">Configure your workspace</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px', maxWidth: 600 }}>
        {/* Profile */}
        <div className="section-card">
          <p className="section-label">Profile</p>
          <label style={{ fontSize: 12, color: 'var(--text3)', display: 'block', marginBottom: 6 }}>Display Name</label>
          <input className="input" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
        </div>

        {/* API Key */}
        <div className="section-card">
          <p className="section-label">Groq API Key (Free)</p>
          <p style={{ fontSize: 12.5, color: 'var(--text3)', marginBottom: 12, lineHeight: 1.6 }}>
            Get your free key at <a href="https://console.groq.com" target="_blank" rel="noreferrer" style={{ color: 'var(--gold)', textDecoration: 'none' }}>console.groq.com</a> → API Keys → Create Key. Stored locally in your browser only.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <input className="input" type={showKey ? 'text' : 'password'} placeholder="gsk_…" value={apiKey} onChange={e => setApiKey(e.target.value)} />
            <button className="btn btn-secondary" style={{ flexShrink: 0, padding: '8px 14px', fontSize: 12 }} onClick={() => setShowKey(v => !v)}>{showKey ? 'Hide' : 'Show'}</button>
          </div>
          {state.apiKey && <p style={{ marginTop: 8, fontSize: 12, color: 'var(--green)', fontFamily: "'JetBrains Mono', monospace" }}>✓ API key is set</p>}
        </div>

        {/* Data */}
        <div className="section-card">
          <p className="section-label">Your Data</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 16 }}>
            {[{ l:'Snippets', v: state.snippets.length },{ l:'Topics', v: state.topics.length },{ l:'Completed', v: state.topics.filter(t=>t.completed).length }].map(d => (
              <div key={d.l} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 7, padding: '12px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 22, color: 'var(--gold)' }}>{d.v}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{d.l}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 12 }}>All data is stored in your browser's LocalStorage.</p>
          <button className="btn btn-danger" onClick={clearData}>Clear All Data</button>
        </div>

        {/* About */}
        <div className="section-card">
          <p className="section-label">About</p>
          <p style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.65, marginBottom: 12 }}>
            DevWorkspace — a developer productivity suite with AI coding assistant, snippet manager, and learning tracker. Built with React + Vite + Tailwind CSS. Powered by Groq (Llama 3.3 70B).
          </p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['React 18','Vite 5','Tailwind CSS','Groq API','Llama 3.3 70B'].map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          <p style={{ fontSize: 11, color: 'var(--text3)', marginTop: 12, fontFamily: "'JetBrains Mono', monospace" }}>Made with ❤️ in India 🇮🇳</p>
        </div>

        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '11px 20px', fontSize: 14 }} onClick={save}>
          Save Settings
        </button>
      </div>
    </div>
  )
}
