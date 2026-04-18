import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/useToast.jsx'

const CATS = ['Frontend','Backend','DSA','DevOps','Database','System Design','Other']
const SUGGESTED = [
  { label:'React Hooks', cat:'Frontend' },{ label:'REST API Design', cat:'Backend' },
  { label:'Binary Search', cat:'DSA' },{ label:'Docker Basics', cat:'DevOps' },
  { label:'PostgreSQL Joins', cat:'Database' },{ label:'CAP Theorem', cat:'System Design' },
]
const CAT_COLOR = { Frontend:'#D4A853', Backend:'#4A9B6A', DSA:'#5A7ACC', DevOps:'#CC8A30', Database:'#5A9ACC', 'System Design':'#9A5ACC', Other:'#6A6A6A' }

export default function LearningTracker() {
  const { state, dispatch } = useApp()
  const [input, setInput] = useState(''); const [cat, setCat] = useState('Frontend'); const [filter, setFilter] = useState('all')
  const { showToast, ToastEl } = useToast()

  const total = state.topics.length; const done = state.topics.filter(t => t.completed).length
  const pct = total > 0 ? Math.round((done/total)*100) : 0
  const filtered = state.topics.filter(t => filter === 'done' ? t.completed : filter === 'pending' ? !t.completed : true)

  function add(label, category) {
    const text = (label || input).trim()
    if (!text) { showToast('Enter a topic name', '⚠'); return }
    dispatch({ type: 'ADD_TOPIC', payload: { id: Date.now().toString(), label: text, category: category || cat, completed: false, addedAt: new Date().toLocaleDateString('en-IN') } })
    setInput(''); showToast('Topic added')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {ToastEl}
      <div className="page-header">
        <div>
          <h1 className="page-title">Learning Tracker</h1>
          <p className="page-sub">Track your developer journey</p>
        </div>
        {total > 0 && <span className="badge badge-gold">{pct}% complete</span>}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
          {[{ l:'Total', v: total, c:'var(--gold)' },{ l:'Done', v: done, c:'var(--green)' },{ l:'Pending', v: total-done, c:'var(--text3)' }].map(s => (
            <div key={s.l} className="card" style={{ padding: '16px 20px', textAlign: 'center' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 28, color: s.c }}>{s.v}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text3)', marginTop: 3 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {total > 0 && (
          <div className="card" style={{ padding: '14px 16px', marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 12.5, color: 'var(--text2)', fontWeight: 600 }}>Progress</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'var(--gold)' }}>{pct}%</span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
          </div>
        )}

        {/* Add topic */}
        <div className="card" style={{ padding: 18, marginBottom: 20 }}>
          <p className="section-label">Add Topic</p>
          <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
            <input className="input" placeholder="e.g. React Context API, Binary Trees…" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} />
            <select className="input" style={{ maxWidth: 150 }} value={cat} onChange={e => setCat(e.target.value)}>
              {CATS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <button className="btn btn-primary" onClick={() => add()} style={{ flexShrink: 0 }}>Add</button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {SUGGESTED.filter(s => !state.topics.some(t => t.label === s.label)).slice(0,6).map(s => (
              <button key={s.label} onClick={() => add(s.label, s.cat)} style={{ background: 'var(--surface)', color: CAT_COLOR[s.cat], border: '1px solid var(--border2)', borderRadius: 5, padding: '3px 10px', fontSize: 11.5, cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                + {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter */}
        {total > 0 && (
          <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
            {[['all',`All (${total})`],['pending',`Pending (${total-done})`],['done',`Done (${done})`]].map(([f,label]) => (
              <button key={f} onClick={() => setFilter(f)} style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 12, padding: '6px 14px', borderRadius: 6, border: '1.5px solid', borderColor: filter === f ? 'var(--gold)' : 'var(--border)', background: filter === f ? 'var(--gold)' : 'transparent', color: filter === f ? '#1A0E00' : 'var(--text3)', cursor: 'pointer', transition: 'all 0.15s' }}>{label}</button>
            ))}
          </div>
        )}

        {total === 0 && (
          <div className="card fade-in" style={{ padding: 48, textAlign: 'center' }}>
            <p style={{ fontSize: 32, marginBottom: 10 }}>◎</p>
            <p style={{ fontFamily: "'Fraunces', serif", fontSize: 18, color: 'var(--cream)', marginBottom: 6 }}>Start your learning journey</p>
            <p style={{ fontSize: 13, color: 'var(--text3)' }}>Add topics above to start tracking</p>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filtered.map(t => (
            <div key={t.id} className="topic-row fade-in" style={{ opacity: t.completed ? 0.75 : 1 }}>
              <button onClick={() => dispatch({ type: 'TOGGLE_TOPIC', payload: t.id })} style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${t.completed ? 'var(--green)' : 'var(--border2)'}`, background: t.completed ? 'var(--green)' : 'transparent', color: 'var(--bg)', fontSize: 10, cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                {t.completed ? '✓' : ''}
              </button>
              <div style={{ flex: 1 }}>
                <span style={{ fontWeight: 600, fontSize: 13.5, color: t.completed ? 'var(--text3)' : 'var(--text)', textDecoration: t.completed ? 'line-through' : 'none' }}>{t.label}</span>
                <div style={{ display: 'flex', gap: 7, marginTop: 3 }}>
                  <span style={{ fontSize: 10.5, color: CAT_COLOR[t.category], background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 4, padding: '1px 7px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{t.category}</span>
                  <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: "'JetBrains Mono', monospace" }}>{t.addedAt}</span>
                </div>
              </div>
              {t.completed && <span className="tag tag-green">Done</span>}
              <button className="btn btn-ghost" style={{ fontSize: 11, color: 'var(--red)' }} onClick={() => dispatch({ type: 'DELETE_TOPIC', payload: t.id })}>Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
