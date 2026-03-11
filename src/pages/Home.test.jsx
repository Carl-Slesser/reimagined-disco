import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Home from './Home'

describe('Home', () => {
  it('renders hero and feature links', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    )
    expect(screen.getByText('Grounded')).toBeInTheDocument()
    expect(screen.getByText('Records')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Listen to catalog/i })).toHaveAttribute('href', '/catalog')
    expect(screen.getByRole('link', { name: /Visit shop/i })).toHaveAttribute('href', '/shop')
  })
})
