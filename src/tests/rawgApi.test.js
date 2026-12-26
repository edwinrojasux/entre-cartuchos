import {
  describe,
  test,
  expect,
  jest,
  beforeEach
} from '@jest/globals'

import axios from 'axios'

import {
  getGames,
  getGameDetails,
  getGenres,
  getPlatforms
} from '../services/rawgApi'

jest.mock('axios', () => ({
  __esModule: true,
  default: {
    create: jest.fn(() => ({
      get: jest.fn()
    }))
  }
}))

const mockGet = axios.create.mock.results[0].value.get

beforeEach(() => {
  mockGet.mockReset()
})

describe('Servicio API de RAWG', () => {
  test('Obtiene correctamente los videojuegos', async () => {
    const response = {
      results: [{ id: 1, name: 'Videojuego de prueba' }],
      count: 1,
      hasNext: false
    }

    const params = { search: 'Zelda', page: 1 }
    const signal = new AbortController().signal

    mockGet.mockResolvedValueOnce({ data: response })

    const result = await getGames(params, signal)

    expect(mockGet).toHaveBeenCalledWith('/games', {
      params,
      signal
    })

    expect(result).toEqual(response)
  })

  test('Obtiene los detalles de un videojuego', async () => {
    const game = {
      id: 1,
      name: 'Videojuego de prueba',
      rating: 4.5
    }

    const signal = new AbortController().signal

    mockGet.mockResolvedValueOnce({ data: game })

    const result = await getGameDetails(1, signal)

    expect(mockGet).toHaveBeenCalledWith('/games/1', {
      signal
    })

    expect(result).toEqual(game)
  })

  test('Obtiene géneros de varias páginas', async () => {
    const signal = new AbortController().signal

    mockGet
      .mockResolvedValueOnce({
        data: {
          results: [{ id: 1, name: 'Acción' }],
          hasNext: true
        }
      })
      .mockResolvedValueOnce({
        data: {
          results: [{ id: 2, name: 'Aventura' }],
          hasNext: false
        }
      })

    const result = await getGenres(signal)

    expect(result).toHaveLength(2)
    expect(mockGet).toHaveBeenCalledTimes(2)

    expect(mockGet).toHaveBeenNthCalledWith(1, '/genres', {
      params: { page: 1, page_size: 40 },
      signal
    })

    expect(mockGet).toHaveBeenNthCalledWith(2, '/genres', {
      params: { page: 2, page_size: 40 },
      signal
    })
  })

  test('Obtiene las plataformas disponibles', async () => {
    const platforms = [
      { id: 83, name: 'Nintendo 64' },
      { id: 27, name: 'PlayStation' }
    ]

    const signal = new AbortController().signal

    mockGet.mockResolvedValueOnce({
      data: {
        results: platforms,
        hasNext: false
      }
    })

    const result = await getPlatforms(signal)

    expect(result).toEqual(platforms)

    expect(mockGet).toHaveBeenCalledWith('/platforms', {
      params: { page: 1, page_size: 40 },
      signal
    })
  })

  test('Gestiona errores de conexión', async () => {
    mockGet.mockRejectedValueOnce(
      new Error('Error de conexión')
    )

    await expect(getGames()).rejects.toThrow(
      'Error de conexión'
    )
  })
})