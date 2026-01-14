import { useState, useEffect } from 'react'
import { stockService } from '../services/stockService'
import KPICard from './KPICard'
import SegmentCard from './SegmentCard'
import './Dashboard.css'

const Dashboard = () => {
  const [lastUpdated, setLastUpdated] = useState(null)
  const [totalStocks, setTotalStocks] = useState(0)
  const [uploadDates, setUploadDates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      const [lastUpdatedRes, stocksRes, datesRes] = await Promise.all([
        stockService.getLastUpdatedDate(),
        stockService.getAllStocks(),
        stockService.getUploadDates()
      ])

      if (lastUpdatedRes.data) {
        setLastUpdated(lastUpdatedRes.data.upload_date)
      }
      if (stocksRes.data) {
        setTotalStocks(stocksRes.data.length)
      }
      if (datesRes.data) {
        setUploadDates(datesRes.data)
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const segments = [
    { name: 'Sales', icon: '📈', color: '#10b981' },
    { name: 'Intrinsic Value', icon: '💎', color: '#6366f1' },
    { name: 'EPS', icon: '📊', color: '#8b5cf6' },
    { name: 'PE Ratio', icon: '📉', color: '#f59e0b' },
    { name: 'ROC', icon: '🎯', color: '#ec4899' },
    { name: 'ROE', icon: '🚀', color: '#06b6d4' }
  ]

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Stock Screening Dashboard</h1>
        <p className="dashboard-subtitle">Identify multi-baggers through comprehensive analysis</p>
      </div>

      <div className="kpi-section">
        <KPICard
          title="Last Updated"
          value={formatDate(lastUpdated)}
          icon="📅"
          color="#6366f1"
        />
        <KPICard
          title="Total Stocks"
          value={totalStocks.toLocaleString()}
          icon="📊"
          color="#10b981"
        />
        <KPICard
          title="Data Sets"
          value={uploadDates.length}
          icon="📁"
          color="#8b5cf6"
        />
      </div>

      <div className="segments-section">
        <h2 className="section-title">Analysis Segments</h2>
        <div className="segments-grid">
          {segments.map((segment) => (
            <SegmentCard
              key={segment.name}
              name={segment.name}
              icon={segment.icon}
              color={segment.color}
            />
          ))}
        </div>
      </div>

      {uploadDates.length > 0 && (
        <div className="upload-dates-section">
          <h2 className="section-title">Available Data Sets</h2>
          <div className="dates-list">
            {uploadDates.map((date, index) => (
              <div key={index} className="date-badge">
                {formatDate(date)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
