import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import VirtualScreener from '../VirtualScreener'
import { stockService } from '../../services/stockService'

vi.mock('../../services/stockService')

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('VirtualScreener', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders virtual screener component', async () => {
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    
    renderWithRouter(<VirtualScreener />)
    
    await waitFor(() => {
      expect(screen.getByText('Virtual Screener')).toBeInTheDocument()
    })
  })

  it('displays search input', async () => {
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    
    renderWithRouter(<VirtualScreener />)
    
    await waitFor(() => {
      const searchInput = screen.getByPlaceholderText(/Search by ticker/i)
      expect(searchInput).toBeInTheDocument()
    })
  })

  it('displays filter inputs', async () => {
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    
    renderWithRouter(<VirtualScreener />)
    
    await waitFor(() => {
      expect(screen.getByLabelText(/Min ROE/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/Min ROC/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/Min Sales Growth/i)).toBeInTheDocument()
    })
  })

  it('displays sort controls', async () => {
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    
    renderWithRouter(<VirtualScreener />)
    
    await waitFor(() => {
      expect(screen.getByText('Sort By:')).toBeInTheDocument()
    })
  })

  it('loads stocks on mount', async () => {
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    
    renderWithRouter(<VirtualScreener />)
    
    await waitFor(() => {
      expect(stockService.getAllStocks).toHaveBeenCalled()
    })
  })

  it('displays no stocks message when no stocks match filters', async () => {
    stockService.getAllStocks = vi.fn().mockResolvedValue({ data: [], error: null })
    
    renderWithRouter(<VirtualScreener />)
    
    await waitFor(() => {
      expect(screen.getByText(/No stocks match your criteria/i)).toBeInTheDocument()
    })
  })
})
