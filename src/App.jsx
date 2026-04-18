import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import AIHelper from './pages/AIHelper'
import Snippets from './pages/Snippets'
import LearningTracker from './pages/LearningTracker'
import Settings from './pages/Settings'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<AIHelper />} />
            <Route path="snippets" element={<Snippets />} />
            <Route path="tracker" element={<LearningTracker />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
