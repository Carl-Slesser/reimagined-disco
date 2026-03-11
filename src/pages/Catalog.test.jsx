import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Catalog from './Catalog'

describe('Catalog', () => {
  it('renders track list and player placeholder', () => {
    render(
      <BrowserRouter>
        <Catalog />
      </BrowserRouter>
    )
    expect(screen.getByText('Back catalog')).toBeInTheDocument()
    expect(screen.getByText('Midnight Drive')).toBeInTheDocument()
    expect(screen.getByText('Select a track from the catalog')).toBeInTheDocument()
  })

  it('shows track in player when clicked', () => {
    render(
      <BrowserRouter>
        <Catalog />
      </BrowserRouter>
    )
    fireEvent.click(screen.getByText('Midnight Drive'))
    expect(screen.getByRole('button', { name: /Play/i })).toBeInTheDocument()
  })
})
