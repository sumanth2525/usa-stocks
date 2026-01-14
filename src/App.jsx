import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ImportCSV from './components/ImportCSV'
import CompareCSV from './components/CompareCSV'
import VirtualScreener from './components/VirtualScreener'
import './App.css'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  return (
    <Router>
      <div className="app">
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={closeSidebar}
          onToggle={toggleSidebar}
        />
        <main className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/import-csv" element={<ImportCSV />} />
            <Route path="/compare-csv" element={<CompareCSV />} />
            <Route path="/virtual-screener" element={<VirtualScreener />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
