import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Dashboard from '../Dashboard'
import { stockService } from '../../services/stockService'

vi.mock('../../services/stockService')

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders dashboard header', async () => {
    stockService.getLastUpdatedDate = vi.fn().mockResolvedValue({ data: null, error: null })
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: [], error: null })

    renderWithRouter(<Dashboard />)
    
    await waitFor(() => {
      expect(screen.getByText('Stock Screening Dashboard')).toBeInTheDocument()
    })
  })

  it('displays loading state initially', () => {
    stockService.getLastUpdatedDate = vi.fn().mockImplementation(() => new Promise(() => {}))
    stockService.getAllStocks = vi.fn().mockImplementation(() => new Promise(() => {}))
    stockService.getUploadDates = vi.fn().mockImplementation(() => new Promise(() => {}))

    renderWithRouter(<Dashboard />)
    expect(screen.getByText('Loading dashboard...')).toBeInTheDocument()
  })

  it('displays KPI cards with data', async () => {
    const mockDate = { upload_date: '2024-01-15', created_at: '2024-01-15T10:00:00Z' }
    stockService.getLastUpdatedDate = vi.fn().mockResolvedValue({ data: mockDate, error: null })
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [{ ticker: 'NVDA' }], error: null })
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: ['2024-01-15'], error: null })

    renderWithRouter(<Dashboard />)
    
    await waitFor(() => {
      expect(screen.getByText('Last Updated')).toBeInTheDocument()
      expect(screen.getByText('Total Stocks')).toBeInTheDocument()
    }, { timeout: 3000 })
  })

  it('displays all segment cards', async () => {
    stockService.getLastUpdatedDate = vi.fn().mockResolvedValue({ data: null, error: null })
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: [], error: null })

    renderWithRouter(<Dashboard />)
    
    await waitFor(() => {
      expect(screen.getByText('Sales')).toBeInTheDocument()
      expect(screen.getByText('Intrinsic Value')).toBeInTheDocument()
      expect(screen.getByText('EPS')).toBeInTheDocument()
      expect(screen.getByText('PE Ratio')).toBeInTheDocument()
      expect(screen.getByText('ROC')).toBeInTheDocument()
      expect(screen.getByText('ROE')).toBeInTheDocument()
    }, { timeout: 3000 })
  })

  it('displays dashboard subtitle', async () => {
    stockService.getLastUpdatedDate = vi.fn().mockResolvedValue({ data: null, error: null })
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: [], error: null })

    renderWithRouter(<Dashboard />)
    
    await waitFor(() => {
      expect(screen.getByText(/Identify multi-baggers/i)).toBeInTheDocument()
    })
  })
})
