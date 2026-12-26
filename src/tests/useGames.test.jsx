import {
  describe,
  test,
  expect,
  jest,
  beforeEach
} from '@jest/globals'

import {
  renderHook,
  waitFor,
  act
} from '@testing-library/react'

import * as gamesHooks from '../hooks/useGames'
import { getGames } from '../services/rawgApi'
import { createWrapper } from './testUtils'

const useGames = gamesHooks.useGames ?? gamesHooks.default

jest.mock('../services/rawgApi', () => ({
  getGames: jest.fn()
}))

const response = {
  results: [{ id: 1, name: 'Videojuego de prueba' }],
  count: 1,
  hasNext: false,
  hasPrevious: false
}

beforeEach(() => {
  getGames.mockReset()
})

describe('Custom Hook - useGames', () => {
  test('Carga correctamente los videojuegos', async () => {
    getGames.mockResolvedValue(response)

    const { wrapper } = createWrapper()

    const { result } = renderHook(
      () => useGames(),
      { wrapper }
    )

    await waitFor(() => {
      expect(result.current.status).toBe('succeeded')
    })

    expect(result.current.items).toEqual(response.results)
    expect(result.current.count).toBe(1)
  })

  test('Envía correctamente los filtros a la API', async () => {
    getGames.mockResolvedValue(response)

    const { wrapper } = createWrapper()

    renderHook(
      () => useGames({
        search: 'Zelda',
        genres: '4',
        platforms: '83',
        page: 2,
        pageSize: 12
      }),
      { wrapper }
    )

    await waitFor(() => {
      expect(getGames).toHaveBeenCalledWith(
        expect.objectContaining({
          search: 'Zelda',
          genres: '4',
          platforms: '83',
          page: 2,
          page_size: 12
        }),
        expect.anything()
      )
    })
  })

  test('Actualiza la búsqueda al cambiar los parámetros', async () => {
    getGames.mockResolvedValue(response)

    const { wrapper } = createWrapper()

    const { rerender } = renderHook(
      ({ search }) => useGames({ search }),
      {
        wrapper,
        initialProps: { search: 'Zelda' }
      }
    )

    await waitFor(() => {
      expect(getGames).toHaveBeenCalledWith(
        expect.objectContaining({ search: 'Zelda' }),
        expect.anything()
      )
    })

    rerender({ search: 'Mario' })

    await waitFor(() => {
      expect(getGames).toHaveBeenLastCalledWith(
        expect.objectContaining({ search: 'Mario' }),
        expect.anything()
      )
    })
  })

  test('Gestiona errores y permite reintentar', async () => {
    getGames
      .mockRejectedValueOnce(new Error('Error de conexión'))
      .mockResolvedValueOnce(response)

    const { wrapper } = createWrapper()

    const { result } = renderHook(
      () => useGames(),
      { wrapper }
    )

    await waitFor(() => {
      expect(result.current.status).toBe('failed')
    })

    expect(result.current.error).toBe(
      'No se pudieron cargar los videojuegos'
    )

    act(() => {
      result.current.retry()
    })

    await waitFor(() => {
      expect(result.current.status).toBe('succeeded')
    })

    expect(result.current.error).toBeNull()
  })

  test('Cancela la petición al desmontar el hook', async () => {
    getGames.mockImplementation(
      () => new Promise(() => {})
    )

    const { wrapper } = createWrapper()

    const { unmount } = renderHook(
      () => useGames(),
      { wrapper }
    )

    await waitFor(() => {
      expect(getGames).toHaveBeenCalled()
    })

    const signal = getGames.mock.calls[0][1]

    expect(signal.aborted).toBe(false)

    unmount()

    expect(signal.aborted).toBe(true)
  })
})