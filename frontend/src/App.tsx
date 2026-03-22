import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { LayoutDashboard, UserCircle, Briefcase, Settings } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import ProfilePage from './pages/ProfilePage'

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-card border-r border-border flex flex-col p-4 shadow-sm">
      <h1 className="text-2xl font-bold text-primary mb-8 tracking-tight">IJAAE</h1>
      <nav className="flex flex-col gap-2">
        <Link to="/" className="flex items-center gap-3 p-3 rounded-md hover:bg-secondary transition-colors text-foreground font-medium">
          <LayoutDashboard className="w-5 h-5 text-muted-foreground" /> Dashboard
        </Link>
        <Link to="/profile" className="flex items-center gap-3 p-3 rounded-md hover:bg-secondary transition-colors text-foreground font-medium">
          <UserCircle className="w-5 h-5 text-muted-foreground" /> Profile & Skills
        </Link>
        <Link to="/jobs" className="flex items-center gap-3 p-3 rounded-md hover:bg-secondary transition-colors text-foreground font-medium">
          <Briefcase className="w-5 h-5 text-muted-foreground" /> Discovered Jobs
        </Link>
        <Link to="/settings" className="flex items-center gap-3 p-3 rounded-md hover:bg-secondary transition-colors text-foreground font-medium mt-auto">
          <Settings className="w-5 h-5 text-muted-foreground" /> Settings
        </Link>
      </nav>
    </div>
  )
}

function App() {
  return (
    <Router>
      <div className="flex bg-background min-h-screen text-foreground font-sans">
        <Sidebar />
        <main className="flex-1 p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/jobs" element={<Dashboard />} />
            <Route path="/settings" element={<div>Settings Component</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
