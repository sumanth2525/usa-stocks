import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { stockService } from '../services/stockService'
import { TrendingUp, ArrowUp, ArrowDown } from 'lucide-react'
import './CompareCSV.css'

const CompareCSV = () => {
  const location = useLocation()
  const [uploadDates, setUploadDates] = useState([])
  const [date1, setDate1] = useState('')
  const [date2, setDate2] = useState('')
  const [selectedSegment, setSelectedSegment] = useState(
    location.state?.selectedSegment || 'Sales'
  )
  const [comparisons, setComparisons] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const segments = [
    'Sales',
    'Intrinsic Value',
    'EPS',
    'PE Ratio',
    'ROC',
    'ROE',
    'Market Cap',
    'EBITDA',
    'Sales Growth'
  ]

  useEffect(() => {
    loadUploadDates()
  }, [])

  useEffect(() => {
    if (date1 && date2 && selectedSegment) {
      handleCompare()
    }
  }, [date1, date2, selectedSegment])

  const loadUploadDates = async () => {
    const { data, error } = await stockService.getUploadDates()
    if (error) {
      setError('Error loading upload dates')
      return
    }
    if (data && data.length > 0) {
      setUploadDates(data)
      if (data.length >= 2) {
        setDate1(data[1]) // Second most recent
        setDate2(data[0]) // Most recent
      } else if (data.length === 1) {
        setDate2(data[0])
      }
    }
  }

  const handleCompare = async () => {
    if (!date1 || !date2) {
      setError('Please select both dates for comparison')
      return
    }

    if (date1 === date2) {
      setError('Please select different dates for comparison')
      return
    }

    setLoading(true)
    setError(null)

    const { data, error: compareError } = await stockService.compareStocks(
      date1,
      date2,
      selectedSegment
    )

    if (compareError) {
      setError(`Error comparing stocks: ${compareError.message}`)
      setComparisons([])
    } else {
      setComparisons(data || [])
    }

    setLoading(false)
  }

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatNumber = (num) => {
    if (num === null || num === undefined) return 'N/A'
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`
    return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  return (
    <div className="compare-csv">
      <div className="compare-header">
        <h1>Compare CSV to CSV</h1>
        <p>Compare stock performance between two different time periods</p>
      </div>

      <div className="compare-controls">
        <div className="control-group">
          <label>Previous Period:</label>
          <select
            value={date1}
            onChange={(e) => setDate1(e.target.value)}
            className="date-select"
          >
            <option value="">Select date...</option>
            {uploadDates.map((date) => (
              <option key={date} value={date}>
                {formatDate(date)}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>Current Period:</label>
          <select
            value={date2}
            onChange={(e) => setDate2(e.target.value)}
            className="date-select"
          >
            <option value="">Select date...</option>
            {uploadDates.map((date) => (
              <option key={date} value={date}>
                {formatDate(date)}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>Segment:</label>
          <select
            value={selectedSegment}
            onChange={(e) => setSelectedSegment(e.target.value)}
            className="segment-select"
          >
            {segments.map((segment) => (
              <option key={segment} value={segment}>
                {segment}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Comparing stocks...</p>
        </div>
      ) : comparisons.length > 0 ? (
        <div className="comparison-results">
          <div className="results-header">
            <h2>
              <TrendingUp size={24} />
              Stocks with Increased {selectedSegment}
            </h2>
            <p className="results-count">{comparisons.length} stocks found</p>
          </div>

          <div className="comparison-table">
            <div className="table-header">
              <div className="col-ticker">Ticker</div>
              <div className="col-company">Company</div>
              <div className="col-previous">Previous</div>
              <div className="col-current">Current</div>
              <div className="col-increase">Increase</div>
              <div className="col-percentage">% Change</div>
            </div>

            {comparisons.map((comparison, index) => (
              <div key={`${comparison.ticker}-${index}`} className="table-row">
                <div className="col-ticker">
                  <strong>{comparison.ticker}</strong>
                </div>
                <div className="col-company">{comparison.company_name}</div>
                <div className="col-previous">
                  {formatNumber(comparison.previous_value)}
                </div>
                <div className="col-current">
                  {formatNumber(comparison.current_value)}
                </div>
                <div className="col-increase">
                  <ArrowUp size={16} className="arrow-up" />
                  {formatNumber(comparison.increase)}
                </div>
                <div className="col-percentage">
                  <span className="percentage-badge positive">
                    +{comparison.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : date1 && date2 && !loading ? (
        <div className="no-results">
          <p>No stocks found with increased {selectedSegment.toLowerCase()} between these periods.</p>
        </div>
      ) : null}
    </div>
  )
}

export default CompareCSV
