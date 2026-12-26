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

import App from '../App'
import { renderWithProviders } from './testUtils'

import {
  getGames,
  getGenres,
  getPlatforms,
  getGameDetails
} from '../services/rawgApi'

jest.mock('../services/rawgApi', () => ({
  getGames: jest.fn(),
  getGenres: jest.fn(),
  getPlatforms: jest.fn(),
  getGameDetails: jest.fn()
}))

const game = {
  id: 1,
  name: 'Videojuego de prueba',
  released: '1998-11-21',
  rating: 4.5,
  description_raw: 'Descripción del videojuego de prueba.',
  platforms: [
    {
      platform: {
        id: 83,
        name: 'Nintendo 64'
      }
    }
  ],
  genres: [],
  developers: [],
  publishers: []
}

beforeEach(() => {
  jest.resetAllMocks()

  getGames.mockResolvedValue({
    results: [game],
    count: 1,
    hasNext: false,
    hasPrevious: false
  })

  getGenres.mockResolvedValue([
    { id: 4, name: 'Acción' }
  ])

  getPlatforms.mockResolvedValue([
    { id: 83, name: 'Nintendo 64' }
  ])

  getGameDetails.mockResolvedValue(game)
})

describe('Integración - Entre Cartuchos', () => {
  test('Muestra correctamente la página de inicio', async () => {
    renderWithProviders(<App />)

    expect(
      screen.getByRole('heading', {
        name: /de los clásicos a los nuevos mundos/i
      })
    ).toBeInTheDocument()

    expect(
      await screen.findByText('Videojuego de prueba')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Consolas por generación'
      })
    ).toBeInTheDocument()
  })

  test('Permite navegar desde explorar hasta mi colección', async () => {
    renderWithProviders(<App />, {
      route: '/explorar'
    })

    await screen.findByText('Videojuego de prueba')

    fireEvent.click(
      screen.getByRole('button', {
        name: /agregar a colección/i
      })
    )

    fireEvent.click(
      screen.getByRole('link', {
        name: 'Mi colección',
        exact: true
      })
    )

    expect(
      screen.getByRole('heading', {
        name: 'Mi colección'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Videojuego de prueba')
    ).toBeInTheDocument()
  })

  test('Muestra un mensaje cuando la colección está vacía', () => {
    renderWithProviders(<App />, {
      route: '/coleccion'
    })

    expect(
      screen.getByText(/tu colección está vacía/i)
    ).toBeInTheDocument()
  })

  test('Muestra las estadísticas de la colección', () => {
    renderWithProviders(<App />, {
      route: '/estadisticas',
      preloadedState: {
        collection: {
          items: [{
            ...game,
            status: 'completed',
            favorite: true
          }]
        }
      }
    })

    expect(
      screen.getByRole('heading', {
        name: 'Estadísticas'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText('100%')
    ).toBeInTheDocument()
  })

  test('Permite explorar juegos desde una generación de consolas', async () => {
    renderWithProviders(<App />, {
      route: '/consolas'
    })

    await screen.findByRole('link', {
      name: /Nintendo 64/i
    })

    fireEvent.click(
      screen.getByRole('link', {
        name: /8 bits/i
      })
    )

    expect(
      screen.getByRole('heading', {
        name: 'Explorar videojuegos'
      })
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(getGames).toHaveBeenLastCalledWith(
        expect.objectContaining({
          platforms: '49,74,26,43,77,23,31,28'
        }),
        expect.anything()
      )
    })

    await screen.findByText('Videojuego de prueba')
  })

  test('Permite explorar videojuegos de una plataforma', async () => {
    renderWithProviders(<App />, {
      route: '/consolas'
    })

    fireEvent.click(
      await screen.findByRole('link', {
        name: /Nintendo 64/i
      })
    )

    await waitFor(() => {
      expect(getGames).toHaveBeenLastCalledWith(
        expect.objectContaining({
          platforms: '83'
        }),
        expect.anything()
      )
    })

    await screen.findByText('Videojuego de prueba')
  })

  test('Permite navegar hacia los detalles de un videojuego', async () => {
    renderWithProviders(<App />, {
      route: '/explorar'
    })

    fireEvent.click(
      await screen.findByRole('link', {
        name: 'Videojuego de prueba',
        exact: true
      })
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Videojuego de prueba'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText('Descripción del videojuego de prueba.')
    ).toBeInTheDocument()

    expect(getGameDetails).toHaveBeenCalledWith(
      '1',
      expect.anything()
    )
  })

  test('Gestiona rutas que no existen', () => {
    renderWithProviders(<App />, {
      route: '/pagina-inexistente'
    })

    expect(
      screen.getByRole('heading', {
        name: 'Página no encontrada'
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', {
        name: 'Regresar al inicio'
      })
    ).toHaveAttribute('href', '/')
  })
})