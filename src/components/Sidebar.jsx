import { NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const NAV = [
  { to: '/',         icon: '⌘', label: 'AI Helper'        },
  { to: '/snippets', icon: '◫', label: 'Snippets'         },
  { to: '/tracker',  icon: '◎', label: 'Learning Tracker' },
  { to: '/settings', icon: '◈', label: 'Settings'         },
]

export default function Sidebar() {
  const { state } = useApp()
  const done    = state.topics.filter(t => t.completed).length
  const pending = state.topics.filter(t => !t.completed).length
  const pct     = state.topics.length > 0 ? Math.round((done / state.topics.length) * 100) : 0

  return (
    <div className="sidebar">
      {/* Brand */}
      <div className="brand">
        <div className="brand-logo">
          <div className="brand-icon">⚡</div>
          <span className="brand-name">DevWorkspace</span>
        </div>
        <p className="brand-sub">Welcome, {state.settings.name}</p>
      </div>

      {/* Nav */}
      <div className="nav-section">
        <p className="nav-label">Menu</p>
        {NAV.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
            <span className="nav-icon">{icon}</span>
            {label}
          </NavLink>
        ))}
      </div>

      {/* Stats */}
      <div className="stats-box">
        <div className="stats-header">Activity</div>
        <div className="stats-body">
          <div className="stat-row">
            <span className="stat-label">Snippets</span>
            <span className="stat-val" style={{ color: 'var(--gold)' }}>{state.snippets.length}</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Completed</span>
            <span className="stat-val" style={{ color: 'var(--green)' }}>{done}</span>
          </div>
          <div className="stat-row">
            <span className="stat-label">Pending</span>
            <span className="stat-val" style={{ color: 'var(--text3)' }}>{pending}</span>
          </div>
          {state.topics.length > 0 && (
            <>
              <div className="prog-bar"><div className="prog-fill" style={{ width: `${pct}%` }} /></div>
              <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: "'JetBrains Mono', monospace" }}>{pct}% complete</div>
            </>
          )}
        </div>
      </div>

      <div className="sidebar-footer">Made with ❤️ in India</div>
    </div>
  )
}
