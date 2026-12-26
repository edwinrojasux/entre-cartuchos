import {
  describe,
  test,
  expect,
  jest,
  beforeEach
} from '@jest/globals'

import {
  screen,
  fireEvent,
  waitFor
} from '@testing-library/react'

import GameCatalog from '../components/gamecatalog/gamecatalog'
import { renderWithProviders } from './testUtils'

import {
  getGames,
  getGenres,
  getPlatforms
} from '../services/rawgApi'

jest.mock('../services/rawgApi', () => ({
  getGames: jest.fn(),
  getGenres: jest.fn(),
  getPlatforms: jest.fn()
}))

const game = {
  id: 1,
  name: 'Videojuego de prueba',
  released: '1998-11-21',
  rating: 4.5,
  platforms: [],
  genres: []
}

const response = {
  results: [game],
  count: 24,
  hasNext: true,
  hasPrevious: false
}

beforeEach(() => {
  jest.resetAllMocks()

  getGames.mockResolvedValue(response)

  getGenres.mockResolvedValue([
    { id: 4, name: 'Acción' }
  ])

  getPlatforms.mockResolvedValue([
    { id: 83, name: 'Nintendo 64' }
  ])
})

describe('Componente - GameCatalog', () => {
  test('Muestra los videojuegos del catálogo', async () => {
    renderWithProviders(<GameCatalog />)

    expect(
      await screen.findByText('Videojuego de prueba')
    ).toBeInTheDocument()

    expect(getGames).toHaveBeenCalledWith(
      expect.objectContaining({ page_size: 12 }),
      expect.anything()
    )
  })

  test('Muestra correctamente el catálogo compacto', async () => {
    renderWithProviders(<GameCatalog compact />)

    expect(
      await screen.findByText('Videojuego de prueba')
    ).toBeInTheDocument()

    expect(getGames).toHaveBeenCalledWith(
      expect.objectContaining({ page_size: 4 }),
      expect.anything()
    )

    expect(
      screen.getByRole('link', {
        name: /ver todos los videojuegos/i
      })
    ).toBeInTheDocument()
  })

  test('Permite buscar videojuegos por nombre', async () => {
    renderWithProviders(<GameCatalog />)

    await screen.findByText('Videojuego de prueba')

    fireEvent.change(
      screen.getByRole('searchbox'),
      { target: { value: 'Zelda' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Buscar' })
    )

    await waitFor(() => {
      expect(getGames).toHaveBeenLastCalledWith(
        expect.objectContaining({ search: 'Zelda' }),
        expect.anything()
      )
    })

    await screen.findByText('Videojuego de prueba')
  })

  test('Filtra videojuegos retro', async () => {
    renderWithProviders(<GameCatalog />)

    await screen.findByText('Videojuego de prueba')

    fireEvent.click(
      screen.getByRole('button', { name: 'Retro' })
    )

    await waitFor(() => {
      expect(getGames).toHaveBeenLastCalledWith(
        expect.objectContaining({
          dates: '1950-01-01,2005-12-31'
        }),
        expect.anything()
      )
    })

    await screen.findByText('Videojuego de prueba')
  })

  test('Filtra videojuegos por plataforma', async () => {
    renderWithProviders(<GameCatalog />)

    await screen.findByRole('option', {
      name: 'Nintendo 64'
    })

    fireEvent.change(
      screen.getByRole('combobox', {
        name: 'Plataforma'
      }),
      { target: { value: '83' } }
    )

    await waitFor(() => {
      expect(getGames).toHaveBeenLastCalledWith(
        expect.objectContaining({ platforms: '83' }),
        expect.anything()
      )
    })

    await screen.findByText('Videojuego de prueba')
  })

  test('Permite avanzar a la siguiente página', async () => {
    renderWithProviders(<GameCatalog />)

    await screen.findByText('Videojuego de prueba')

    fireEvent.click(
      screen.getByRole('button', {
        name: /siguiente/i
      })
    )

    await waitFor(() => {
      expect(getGames).toHaveBeenLastCalledWith(
        expect.objectContaining({ page: 2 }),
        expect.anything()
      )
    })

    expect(
      await screen.findByText('Página 2')
    ).toBeInTheDocument()
  })

  test('Muestra un mensaje cuando no existen resultados', async () => {
    getGames.mockResolvedValue({
      results: [],
      count: 0,
      hasNext: false,
      hasPrevious: false
    })

    renderWithProviders(<GameCatalog />)

    expect(
      await screen.findByText(/no encontramos videojuegos/i)
    ).toBeInTheDocument()
  })

  test('Permite reintentar cuando falla la carga', async () => {
    getGames.mockRejectedValueOnce(
      new Error('Error de conexión')
    )

    renderWithProviders(<GameCatalog />)

    expect(
      await screen.findByText(
        'No se pudieron cargar los videojuegos'
      )
    ).toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Reintentar'
      })
    )

    expect(
      await screen.findByText('Videojuego de prueba')
    ).toBeInTheDocument()
  })
})