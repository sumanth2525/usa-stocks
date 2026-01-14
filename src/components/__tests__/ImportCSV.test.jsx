import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import ImportCSV from '../ImportCSV'
import { stockService } from '../../services/stockService'

vi.mock('../../services/stockService')
vi.mock('papaparse', () => ({
  default: {
    parse: vi.fn()
  }
}))

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('ImportCSV', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders import CSV component', () => {
    renderWithRouter(<ImportCSV />)
    expect(screen.getByText('Import CSV Files')).toBeInTheDocument()
  })

  it('displays file upload area', () => {
    renderWithRouter(<ImportCSV />)
    expect(screen.getByText('Choose CSV File')).toBeInTheDocument()
  })

  it('displays date input', () => {
    renderWithRouter(<ImportCSV />)
    const dateInput = screen.getByLabelText(/Upload Date/i)
    expect(dateInput).toBeInTheDocument()
    expect(dateInput).toHaveAttribute('type', 'date')
  })

  it('shows upload button', () => {
    renderWithRouter(<ImportCSV />)
    const uploadButton = screen.getByText('Upload to Database')
    expect(uploadButton).toBeInTheDocument()
    expect(uploadButton).toBeDisabled()
  })

  it('displays CSV format information', () => {
    renderWithRouter(<ImportCSV />)
    expect(screen.getByText('Expected CSV Format')).toBeInTheDocument()
  })

  it('displays expected CSV columns', () => {
    renderWithRouter(<ImportCSV />)
    expect(screen.getByText(/Ticker/i)).toBeInTheDocument()
    expect(screen.getByText(/Market Cap/i)).toBeInTheDocument()
    expect(screen.getByText(/EPS/i)).toBeInTheDocument()
  })

  it('has upload button disabled when no file selected', () => {
    renderWithRouter(<ImportCSV />)
    const uploadButton = screen.getByText('Upload to Database')
    expect(uploadButton).toBeDisabled()
  })
})
