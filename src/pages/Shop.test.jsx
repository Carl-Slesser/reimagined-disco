import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Shop from './Shop'

describe('Shop', () => {
  it('renders shop title and product grid', () => {
    render(
      <BrowserRouter>
        <Shop />
      </BrowserRouter>
    )
    expect(screen.getByText('Shop')).toBeInTheDocument()
    expect(screen.getByText('Starter Sample Pack')).toBeInTheDocument()
    expect(screen.getByText('Stems Vol. 1')).toBeInTheDocument()
  })

  it('add to cart shows cart section', () => {
    render(
      <BrowserRouter>
        <Shop />
      </BrowserRouter>
    )
    const addButtons = screen.getAllByText('Add to cart')
    fireEvent.click(addButtons[0])
    expect(screen.getByText(/Cart \(1\)/)).toBeInTheDocument()
    expect(screen.getByText('$19.99')).toBeInTheDocument()
  })
})
