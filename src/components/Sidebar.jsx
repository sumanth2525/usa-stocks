import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Home, Upload, GitCompare, Search } from 'lucide-react'
import './Sidebar.css'

const Sidebar = ({ isOpen, onClose, onToggle }) => {
  const location = useLocation()

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/virtual-screener', label: 'Virtual Screener', icon: Search },
    { path: '/import-csv', label: 'Import CSV Files', icon: Upload },
    { path: '/compare-csv', label: 'Compare CSV to CSV', icon: GitCompare }
  ]

  return (
    <>
      <button 
        className="burger-menu-button"
        onClick={onToggle}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Stock Screener</h2>
          <button className="close-button" onClick={onClose} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="sidebar-footer">
          <p className="app-version">v1.0.0</p>
        </div>
      </div>

      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
    </>
  )
}

export default Sidebar
