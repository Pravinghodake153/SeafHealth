import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Login from './pages/Login'
import AgeSelection from './pages/AgeSelection'
import Dashboard from './pages/Dashboard'
import Chatbot from './pages/Chatbot'
import QandA from './pages/QandA'
import AIInsights from './pages/AIInsights'
import MythFact from './pages/MythFact'
import Emergency from './pages/Emergency'
import Institution from './pages/Institution'
import LearnMore from './pages/LearnMore'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Contact from './pages/Contact'
import './index.css'

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="age" element={<AgeSelection />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="chatbot" element={<Chatbot />} />
            <Route path="qa" element={<QandA />} />
            <Route path="insights" element={<AIInsights />} />
            <Route path="myths" element={<MythFact />} />
            <Route path="emergency" element={<Emergency />} />
            <Route path="institution" element={<Institution />} />
            <Route path="about" element={<LearnMore />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
