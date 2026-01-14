import { useState } from 'react'
import Papa from 'papaparse'
import { stockService } from '../services/stockService'
import { Upload, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import './ImportCSV.css'

const ImportCSV = () => {
  const [file, setFile] = useState(null)
  const [uploadDate, setUploadDate] = useState(new Date().toISOString().split('T')[0])
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile && selectedFile.type === 'text/csv') {
      setFile(selectedFile)
      setError(null)
      setResult(null)
    } else {
      setError('Please select a valid CSV file')
      setFile(null)
    }
  }

  const normalizeStockData = (row) => {
    return {
      ticker: row.ticker || row.Ticker || row.symbol || '',
      company_name: row.company_name || row.Company || row.company || '',
      market_cap: parseFloat(row.market_cap || row['Market Cap'] || row.marketCap || 0) || 0,
      roc: parseFloat(row.roc || row.ROC || row.return_on_capital || 0) || 0,
      roe: parseFloat(row.roe || row.ROE || row.return_on_equity || 0) || 0,
      debt_to_equity: parseFloat(row.debt_to_equity || row['Debt to Equity'] || row.debtToEquity || 0) || 0,
      intrinsic_value: parseFloat(row.intrinsic_value || row['Intrinsic Value'] || row.intrinsicValue || 0) || 0,
      sales_value: parseFloat(row.sales_value || row.Sales || row.sales || 0) || 0,
      sales_growth: parseFloat(row.sales_growth || row['Sales Growth'] || row.salesGrowth || 0) || 0,
      ebitda: parseFloat(row.ebitda || row.EBITDA || 0) || 0,
      eps: parseFloat(row.eps || row.EPS || row.earnings_per_share || 0) || 0,
      pe_ratio: parseFloat(row.pe_ratio || row['PE Ratio'] || row.peRatio || 0) || 0
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a CSV file first')
      return
    }

    setUploading(true)
    setError(null)
    setResult(null)

    try {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: async (results) => {
          try {
            if (results.errors.length > 0) {
              console.warn('CSV parsing warnings:', results.errors)
            }

            const stocks = results.data
              .map(normalizeStockData)
              .filter(stock => stock.ticker && stock.ticker.trim() !== '')

            if (stocks.length === 0) {
              setError('No valid stock data found in CSV file')
              setUploading(false)
              return
            }

            const { data, error: insertError } = await stockService.insertStocks(stocks, uploadDate)

            if (insertError) {
              setError(`Error uploading data: ${insertError.message}`)
            } else {
              setResult({
                success: true,
                count: stocks.length,
                message: `Successfully uploaded ${stocks.length} stocks`
              })
              setFile(null)
              // Reset file input
              const fileInput = document.getElementById('csv-file-input')
              if (fileInput) fileInput.value = ''
            }
          } catch (err) {
            setError(`Error processing data: ${err.message}`)
          } finally {
            setUploading(false)
          }
        },
        error: (error) => {
          setError(`Error parsing CSV: ${error.message}`)
          setUploading(false)
        }
      })
    } catch (err) {
      setError(`Error reading file: ${err.message}`)
      setUploading(false)
    }
  }

  return (
    <div className="import-csv">
      <div className="import-header">
        <h1>Import CSV Files</h1>
        <p>Upload stock fundamental data from CSV files to the database</p>
      </div>

      <div className="import-container">
        <div className="upload-section">
          <div className="upload-box">
            <input
              type="file"
              id="csv-file-input"
              accept=".csv"
              onChange={handleFileChange}
              disabled={uploading}
              className="file-input"
            />
            <label htmlFor="csv-file-input" className="file-label">
              <Upload size={48} />
              <span>{file ? file.name : 'Choose CSV File'}</span>
              <span className="file-hint">Click to browse or drag and drop</span>
            </label>
          </div>

          <div className="date-input-group">
            <label htmlFor="upload-date">Upload Date (Quarter/Date):</label>
            <input
              type="date"
              id="upload-date"
              value={uploadDate}
              onChange={(e) => setUploadDate(e.target.value)}
              disabled={uploading}
              className="date-input"
            />
          </div>

          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="upload-button"
          >
            {uploading ? (
              <>
                <Loader className="spinning" size={20} />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={20} />
                Upload to Database
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {result && result.success && (
          <div className="alert alert-success">
            <CheckCircle size={20} />
            <div>
              <strong>Success!</strong>
              <p>{result.message}</p>
              <p className="result-details">Stocks uploaded: {result.count}</p>
            </div>
          </div>
        )}
      </div>

      <div className="csv-format-info">
        <h3>Expected CSV Format</h3>
        <p>Your CSV file should include the following columns (column names can vary):</p>
        <ul>
          <li>Ticker / Symbol</li>
          <li>Company Name</li>
          <li>Market Cap</li>
          <li>ROC (Return on Capital)</li>
          <li>ROE (Return on Equity)</li>
          <li>Debt to Equity</li>
          <li>Intrinsic Value</li>
          <li>Sales / Sales Value</li>
          <li>Sales Growth</li>
          <li>EBITDA</li>
          <li>EPS (Earnings Per Share)</li>
          <li>PE Ratio</li>
        </ul>
      </div>
    </div>
  )
}

export default ImportCSV
