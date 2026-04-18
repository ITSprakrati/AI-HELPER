import { createContext, useContext, useReducer, useEffect } from 'react'

// ── Initial State ─────────────────────────────────────────────
const initialState = {
  snippets: [],
  topics: [],
  apiKey: '',
  settings: {
    name: 'Developer',
    theme: 'light',
  },
}

// ── Reducer ───────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {

    // Snippets
    case 'ADD_SNIPPET':
      return { ...state, snippets: [action.payload, ...state.snippets] }
    case 'DELETE_SNIPPET':
      return { ...state, snippets: state.snippets.filter(s => s.id !== action.payload) }

    // Topics
    case 'ADD_TOPIC':
      return { ...state, topics: [action.payload, ...state.topics] }
    case 'TOGGLE_TOPIC':
      return {
        ...state,
        topics: state.topics.map(t =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      }
    case 'DELETE_TOPIC':
      return { ...state, topics: state.topics.filter(t => t.id !== action.payload) }

    // Settings
    case 'SET_API_KEY':
      return { ...state, apiKey: action.payload }
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } }

    // Hydrate from localStorage
    case 'HYDRATE':
      return { ...state, ...action.payload }

    default:
      return state
  }
}

// ── Context ───────────────────────────────────────────────────
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('devworkspace_data')
      if (saved) {
        const parsed = JSON.parse(saved)
        dispatch({ type: 'HYDRATE', payload: parsed })
      }
    } catch (e) {
      console.warn('Could not load saved data:', e)
    }
  }, [])

  // Persist to localStorage on every state change
  useEffect(() => {
    try {
      localStorage.setItem('devworkspace_data', JSON.stringify(state))
    } catch (e) {
      console.warn('Could not save data:', e)
    }
  }, [state])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
