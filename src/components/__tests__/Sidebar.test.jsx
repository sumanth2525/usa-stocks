import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Sidebar from '../Sidebar'

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>)
}

describe('Sidebar', () => {
  it('renders burger menu button', () => {
    const mockToggle = vi.fn()
    renderWithRouter(<Sidebar isOpen={false} onClose={vi.fn()} onToggle={mockToggle} />)
    
    const burgerButton = screen.getByLabelText('Toggle menu')
    expect(burgerButton).toBeInTheDocument()
  })

  it('renders sidebar header', () => {
    renderWithRouter(<Sidebar isOpen={true} onClose={vi.fn()} onToggle={vi.fn()} />)
    
    expect(screen.getByText('Stock Screener')).toBeInTheDocument()
  })

  it('renders all navigation items', () => {
    renderWithRouter(<Sidebar isOpen={true} onClose={vi.fn()} onToggle={vi.fn()} />)
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Virtual Screener')).toBeInTheDocument()
    expect(screen.getByText('Import CSV Files')).toBeInTheDocument()
    expect(screen.getByText('Compare CSV to CSV')).toBeInTheDocument()
  })

  it('closes sidebar when close button is clicked', () => {
    const mockClose = vi.fn()
    renderWithRouter(<Sidebar isOpen={true} onClose={mockClose} onToggle={vi.fn()} />)
    
    const closeButton = screen.getByLabelText('Close menu')
    closeButton.click()
    
    expect(mockClose).toHaveBeenCalled()
  })

  it('shows sidebar when isOpen is true', () => {
    const { container } = renderWithRouter(
      <Sidebar isOpen={true} onClose={vi.fn()} onToggle={vi.fn()} />
    )
    
    const sidebar = container.querySelector('.sidebar')
    expect(sidebar).toHaveClass('open')
  })

  it('hides sidebar when isOpen is false', () => {
    const { container } = renderWithRouter(
      <Sidebar isOpen={false} onClose={vi.fn()} onToggle={vi.fn()} />
    )
    
    const sidebar = container.querySelector('.sidebar')
    expect(sidebar).not.toHaveClass('open')
  })
})
