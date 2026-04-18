import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/useToast.jsx'

const LANGS = ['javascript','typescript','python','react','css','html','java','go','rust','cpp','other']
const LANG_DOT = { javascript:'#F0DB4F', typescript:'#3178C6', python:'#4B8BBE', react:'#61DAFB', css:'#264DE4', html:'#E34C26', java:'#ED8B00', go:'#00ACD7', rust:'#CE4A17', cpp:'#659AD2', other:'#8A7055' }
const EXAMPLES = [
  { title: 'useFetch Hook', lang: 'react', code: `function useFetch(url) {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    fetch(url).then(r => r.json())\n      .then(d => { setData(d); setLoading(false); });\n  }, [url]);\n\n  return { data, loading };\n}` },
  { title: 'Axios GET', lang: 'javascript', code: `const getData = async () => {\n  try {\n    const { data } = await axios.get('/api/users');\n    return data;\n  } catch (err) {\n    console.error(err.message);\n  }\n};` },
  { title: 'QuickSort', lang: 'python', code: `def quicksort(arr):\n    if len(arr) <= 1: return arr\n    pivot = arr[len(arr) // 2]\n    left  = [x for x in arr if x < pivot]\n    mid   = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quicksort(left) + mid + quicksort(right)` },
]

export default function Snippets() {
  const { state, dispatch } = useApp()
  const [title, setTitle] = useState(''); const [code, setCode] = useState(''); const [lang, setLang] = useState('javascript')
  const [search, setSearch] = useState(''); const [showForm, setShowForm] = useState(false)
  const { showToast, ToastEl } = useToast()

  function add() {
    if (!title.trim() || !code.trim()) { showToast('Title and code required', '⚠'); return }
    dispatch({ type: 'ADD_SNIPPET', payload: { id: Date.now().toString(), title: title.trim(), code: code.trim(), lang, createdAt: new Date().toLocaleDateString('en-IN') } })
    setTitle(''); setCode(''); setShowForm(false); showToast('Snippet saved')
  }

  const filtered = state.snippets.filter(s => s.title.toLowerCase().includes(search.toLowerCase()) || s.lang.includes(search.toLowerCase()))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {ToastEl}
      <div className="page-header">
        <div>
          <h1 className="page-title">Snippets</h1>
          <p className="page-sub">{state.snippets.length} saved snippet{state.snippets.length !== 1 ? 's' : ''}</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-ghost" onClick={() => { const ex = EXAMPLES[Math.floor(Math.random()*EXAMPLES.length)]; setTitle(ex.title); setCode(ex.code); setLang(ex.lang); setShowForm(true); }}>Load Example</button>
          <button className="btn btn-primary" onClick={() => setShowForm(v => !v)}>{showForm ? '✕ Cancel' : '+ New'}</button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
        {showForm && (
          <div className="card fade-in" style={{ padding: 20, marginBottom: 20 }}>
            <p className="section-label">New Snippet</p>
            <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
              <input className="input" placeholder="Snippet title" value={title} onChange={e => setTitle(e.target.value)} />
              <select className="input" style={{ maxWidth: 140 }} value={lang} onChange={e => setLang(e.target.value)}>
                {LANGS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <textarea className="input" placeholder="Paste code here…" value={code} onChange={e => setCode(e.target.value)} rows={8} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5 }} />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
              <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={add}>Save Snippet</button>
            </div>
          </div>
        )}

        {state.snippets.length > 0 && <input className="input" style={{ marginBottom: 16 }} placeholder="Search snippets…" value={search} onChange={e => setSearch(e.target.value)} />}

        {state.snippets.length === 0 && (
          <div className="card fade-in" style={{ padding: 48, textAlign: 'center' }}>
            <p style={{ fontSize: 32, marginBottom: 10 }}>◫</p>
            <p style={{ fontFamily: "'Fraunces', serif", fontSize: 18, color: 'var(--cream)', marginBottom: 6 }}>No snippets yet</p>
            <p style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 16 }}>Save reusable code you want to keep</p>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ New Snippet</button>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(s => <SnippetCard key={s.id} snippet={s}
            onDelete={id => { dispatch({ type: 'DELETE_SNIPPET', payload: id }); showToast('Deleted') }}
            onCopy={code => { navigator.clipboard.writeText(code); showToast('Copied') }}
            dot={LANG_DOT[s.lang] || LANG_DOT.other} />)}
        </div>
        {filtered.length === 0 && state.snippets.length > 0 && <p style={{ textAlign: 'center', color: 'var(--text3)', marginTop: 40 }}>No results for "{search}"</p>}
      </div>
    </div>
  )
}

function SnippetCard({ snippet, onDelete, onCopy, dot }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="snippet-card fade-in">
      <div className="snippet-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: dot, display: 'inline-block', flexShrink: 0 }} />
          <span style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text)' }}>{snippet.title}</span>
          <span className="tag">{snippet.lang}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: "'JetBrains Mono', monospace", marginRight: 4 }}>{snippet.createdAt}</span>
          <button className="btn btn-ghost" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => setOpen(v => !v)}>{open ? '▲' : '▼'}</button>
          <button className="btn btn-ghost" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => onCopy(snippet.code)}>Copy</button>
          <button className="btn btn-ghost" style={{ padding: '3px 8px', fontSize: 11, color: 'var(--red)' }} onClick={() => onDelete(snippet.id)}>Delete</button>
        </div>
      </div>
      {open ? (
        <div className="code-block fade-in" style={{ borderRadius: 0, border: 'none', borderTop: '1px solid var(--border)' }}>
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{snippet.code}</pre>
        </div>
      ) : (
        <div style={{ padding: '8px 14px', cursor: 'pointer' }} onClick={() => setOpen(true)}>
          <pre style={{ margin: 0, fontSize: 12, color: 'var(--text3)', fontFamily: "'JetBrains Mono', monospace", overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{snippet.code.split('\n')[0]}…</pre>
        </div>
      )}
    </div>
  )
}
