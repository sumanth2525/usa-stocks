import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import CompareCSV from '../CompareCSV'
import { stockService } from '../../services/stockService'

vi.mock('../../services/stockService')

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('CompareCSV', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders compare CSV component', async () => {
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: [], error: null })
    renderWithRouter(<CompareCSV />)
    
    await waitFor(() => {
      expect(screen.getByText('Compare CSV to CSV')).toBeInTheDocument()
    })
  })

  it('displays date selectors', async () => {
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: [], error: null })
    renderWithRouter(<CompareCSV />)
    
    await waitFor(() => {
      expect(screen.getByText('Previous Period:')).toBeInTheDocument()
      expect(screen.getByText('Current Period:')).toBeInTheDocument()
    })
  })

  it('displays segment selector', async () => {
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: [], error: null })
    renderWithRouter(<CompareCSV />)
    
    await waitFor(() => {
      expect(screen.getByText('Segment:')).toBeInTheDocument()
    })
  })

  it('displays all segment options', async () => {
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: [], error: null })
    renderWithRouter(<CompareCSV />)
    
    await waitFor(() => {
      expect(screen.getByText('Sales')).toBeInTheDocument()
      expect(screen.getByText('EPS')).toBeInTheDocument()
      expect(screen.getByText('ROE')).toBeInTheDocument()
    })
  })

  it('loads upload dates on mount', async () => {
    const mockDates = ['2024-01-15', '2024-02-15']
    stockService.getUploadDates = vi.fn().mockResolvedValue({ data: mockDates, error: null })
    
    renderWithRouter(<CompareCSV />)
    
    await waitFor(() => {
      expect(stockService.getUploadDates).toHaveBeenCalled()
    })
  })
})
