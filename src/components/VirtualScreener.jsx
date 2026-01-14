import { useState, useEffect } from 'react'
import { stockService } from '../services/stockService'
import { Search, Filter, TrendingUp } from 'lucide-react'
import './VirtualScreener.css'

const VirtualScreener = () => {
  const [stocks, setStocks] = useState([])
  const [filteredStocks, setFilteredStocks] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    minROE: '',
    minROC: '',
    minSalesGrowth: '',
    maxPE: '',
    minIntrinsicValue: ''
  })
  const [sortBy, setSortBy] = useState('sales_growth')
  const [sortOrder, setSortOrder] = useState('desc')

  useEffect(() => {
    loadStocks()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [stocks, searchTerm, filters, sortBy, sortOrder])

  const loadStocks = async () => {
    setLoading(true)
    const { data, error } = await stockService.getAllStocks()
    if (error) {
      console.error('Error loading stocks:', error)
    } else {
      // Get latest data for each ticker
      const latestStocks = {}
      if (data) {
        data.forEach(stock => {
          if (!latestStocks[stock.ticker] || 
              new Date(stock.created_at) > new Date(latestStocks[stock.ticker].created_at)) {
            latestStocks[stock.ticker] = stock
          }
        })
      }
      const uniqueStocks = Object.values(latestStocks)
      setStocks(uniqueStocks)
      setFilteredStocks(uniqueStocks)
    }
    setLoading(false)
  }

  const applyFilters = () => {
    let filtered = [...stocks]

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(stock =>
        stock.ticker?.toLowerCase().includes(term) ||
        stock.company_name?.toLowerCase().includes(term)
      )
    }

    // Numeric filters
    if (filters.minROE) {
      filtered = filtered.filter(s => parseFloat(s.roe || 0) >= parseFloat(filters.minROE))
    }
    if (filters.minROC) {
      filtered = filtered.filter(s => parseFloat(s.roc || 0) >= parseFloat(filters.minROC))
    }
    if (filters.minSalesGrowth) {
      filtered = filtered.filter(s => parseFloat(s.sales_growth || 0) >= parseFloat(filters.minSalesGrowth))
    }
    if (filters.maxPE) {
      filtered = filtered.filter(s => parseFloat(s.pe_ratio || 0) <= parseFloat(filters.maxPE) || !s.pe_ratio)
    }
    if (filters.minIntrinsicValue) {
      filtered = filtered.filter(s => parseFloat(s.intrinsic_value || 0) >= parseFloat(filters.minIntrinsicValue))
    }

    // Sorting
    filtered.sort((a, b) => {
      const aVal = parseFloat(a[sortBy] || 0)
      const bVal = parseFloat(b[sortBy] || 0)
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal
    })

    setFilteredStocks(filtered)
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      minROE: '',
      minROC: '',
      minSalesGrowth: '',
      maxPE: '',
      minIntrinsicValue: ''
    })
    setSearchTerm('')
  }

  const formatNumber = (num) => {
    if (num === null || num === undefined || num === '') return 'N/A'
    const val = parseFloat(num)
    if (isNaN(val)) return 'N/A'
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`
    if (val >= 1e6) return `$${(val / 1e6).toFixed(2)}M`
    if (val >= 1e3) return `$${(val / 1e3).toFixed(2)}K`
    return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  const formatPercentage = (num) => {
    if (num === null || num === undefined || num === '') return 'N/A'
    const val = parseFloat(num)
    if (isNaN(val)) return 'N/A'
    return `${val >= 0 ? '+' : ''}${val.toFixed(2)}%`
  }

  if (loading) {
    return (
      <div className="screener-loading">
        <div className="spinner"></div>
        <p>Loading stocks...</p>
      </div>
    )
  }

  return (
    <div className="virtual-screener">
      <div className="screener-header">
        <h1>Virtual Screener</h1>
        <p>Screen and filter stocks to identify potential multi-baggers</p>
      </div>

      <div className="screener-controls">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by ticker or company name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-section">
          <div className="filters-header">
            <Filter size={20} />
            <h3>Filters</h3>
            <button onClick={clearFilters} className="clear-filters-btn">
              Clear All
            </button>
          </div>

          <div className="filters-grid">
            <div className="filter-group">
              <label>Min ROE (%)</label>
              <input
                type="number"
                value={filters.minROE}
                onChange={(e) => handleFilterChange('minROE', e.target.value)}
                placeholder="e.g., 15"
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Min ROC (%)</label>
              <input
                type="number"
                value={filters.minROC}
                onChange={(e) => handleFilterChange('minROC', e.target.value)}
                placeholder="e.g., 20"
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Min Sales Growth (%)</label>
              <input
                type="number"
                value={filters.minSalesGrowth}
                onChange={(e) => handleFilterChange('minSalesGrowth', e.target.value)}
                placeholder="e.g., 25"
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Max PE Ratio</label>
              <input
                type="number"
                value={filters.maxPE}
                onChange={(e) => handleFilterChange('maxPE', e.target.value)}
                placeholder="e.g., 30"
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Min Intrinsic Value</label>
              <input
                type="number"
                value={filters.minIntrinsicValue}
                onChange={(e) => handleFilterChange('minIntrinsicValue', e.target.value)}
                placeholder="e.g., 100"
                className="filter-input"
              />
            </div>
          </div>
        </div>

        <div className="sort-controls">
          <label>Sort By:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="sales_growth">Sales Growth</option>
            <option value="roe">ROE</option>
            <option value="roc">ROC</option>
            <option value="market_cap">Market Cap</option>
            <option value="intrinsic_value">Intrinsic Value</option>
            <option value="eps">EPS</option>
          </select>
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="sort-order-btn"
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className="results-summary">
        <p>
          Showing <strong>{filteredStocks.length}</strong> of <strong>{stocks.length}</strong> stocks
        </p>
      </div>

      <div className="stocks-grid">
        {filteredStocks.length > 0 ? (
          filteredStocks.map((stock, index) => (
            <div key={`${stock.ticker}-${index}`} className="stock-card">
              <div className="stock-header">
                <div>
                  <h3 className="stock-ticker">{stock.ticker}</h3>
                  <p className="stock-company">{stock.company_name || 'N/A'}</p>
                </div>
                {parseFloat(stock.sales_growth || 0) > 20 && (
                  <span className="multi-bagger-badge">
                    <TrendingUp size={16} />
                    Potential Multi-bagger
                  </span>
                )}
              </div>

              <div className="stock-metrics">
                <div className="metric">
                  <span className="metric-label">Market Cap</span>
                  <span className="metric-value">{formatNumber(stock.market_cap)}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">ROE</span>
                  <span className="metric-value">{formatPercentage(stock.roe)}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">ROC</span>
                  <span className="metric-value">{formatPercentage(stock.roc)}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Sales Growth</span>
                  <span className={`metric-value ${parseFloat(stock.sales_growth || 0) > 0 ? 'positive' : ''}`}>
                    {formatPercentage(stock.sales_growth)}
                  </span>
                </div>
                <div className="metric">
                  <span className="metric-label">PE Ratio</span>
                  <span className="metric-value">{formatNumber(stock.pe_ratio)}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Intrinsic Value</span>
                  <span className="metric-value">{formatNumber(stock.intrinsic_value)}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">EPS</span>
                  <span className="metric-value">{formatNumber(stock.eps)}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">EBITDA</span>
                  <span className="metric-value">{formatNumber(stock.ebitda)}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-stocks">
            <p>No stocks match your criteria. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default VirtualScreener
