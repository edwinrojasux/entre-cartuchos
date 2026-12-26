import { describe, test, expect, jest } from '@jest/globals'
import { screen, within } from '@testing-library/react'

import Footer from '../components/footer/footer'
import { renderWithProviders } from './testUtils'

jest.mock('../services/rawgApi', () => ({
  getGames: jest.fn()
}))

describe('Componente - Footer', () => {
  test('Muestra la identidad y los créditos del proyecto', () => {
    renderWithProviders(<Footer />)

    const footer = screen.getByRole('contentinfo')

    expect(
      within(footer).getByText('ENTRE CARTUCHOS')
    ).toBeInTheDocument()

    expect(
      within(footer).getByText(/Edwin Emmanuel Rojas Morales/)
    ).toBeInTheDocument()
  })

  test('Incluye el enlace a la fuente de datos RAWG', () => {
    renderWithProviders(<Footer />)

    expect(
      screen.getByRole('link', { name: 'RAWG' })
    ).toHaveAttribute('href', 'https://rawg.io/')
  })
})