import { describe, test, expect, jest } from '@jest/globals'
import { screen, fireEvent } from '@testing-library/react'

import GameCard from '../components/gamecard/gamecard'
import { renderWithProviders } from './testUtils'

jest.mock('../services/rawgApi', () => ({
  getGames: jest.fn()
}))

const game = {
  id: 1,
  name: 'Videojuego de prueba',
  background_image: 'https://example.com/game.jpg',
  released: '1998-11-21',
  rating: 4.5,
  platforms: [
    {
      platform: {
        id: 83,
        name: 'Nintendo 64'
      }
    }
  ],
  genres: []
}

describe('Componente - GameCard', () => {
  test('Muestra la información del videojuego', () => {
    renderWithProviders(<GameCard game={game} />)

    expect(
      screen.getByText('Videojuego de prueba')
    ).toBeInTheDocument()

    expect(
      screen.getByText(/Nintendo 64/)
    ).toBeInTheDocument()

    expect(
      screen.getByText(/1998/)
    ).toBeInTheDocument()

    expect(
      screen.getByText('4,5')
    ).toBeInTheDocument()
  })

  test('Genera el enlace a los detalles', () => {
    renderWithProviders(<GameCard game={game} />)

    expect(
      screen.getByRole('link', {
        name: 'Videojuego de prueba'
      })
    ).toHaveAttribute('href', '/juego/1')
  })

  test('Agrega un videojuego a la colección', () => {
    const { store } = renderWithProviders(
      <GameCard game={game} />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: /agregar a colección/i
      })
    )

    expect(
      store.getState().collection.items
    ).toHaveLength(1)

    expect(
      screen.getByRole('combobox')
    ).toHaveValue('pending')
  })

  test('Permite cambiar el estado del videojuego', () => {
    const { store } = renderWithProviders(
      <GameCard game={game} />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: /agregar a colección/i
      })
    )

    fireEvent.change(
      screen.getByRole('combobox'),
      {
        target: { value: 'completed' }
      }
    )

    expect(
      store.getState().collection.items[0].status
    ).toBe('completed')
  })

  test('Permite agregar y quitar favoritos', () => {
    const { store } = renderWithProviders(
      <GameCard game={game} />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: /agregar a favoritos/i
      })
    )

    expect(
      store.getState().collection.items[0].favorite
    ).toBe(true)

    fireEvent.click(
      screen.getByRole('button', {
        name: /quitar de favoritos/i
      })
    )

    expect(
      store.getState().collection.items[0].favorite
    ).toBe(false)
  })

  test('Permite eliminar un videojuego de la colección', () => {
    const { store } = renderWithProviders(
      <GameCard game={game} showRemove />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: /agregar a colección/i
      })
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: /eliminar/i
      })
    )

    expect(
      store.getState().collection.items
    ).toHaveLength(0)
  })
})