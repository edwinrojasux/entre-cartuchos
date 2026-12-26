import { describe, test, expect, jest } from '@jest/globals'
import { configureStore } from '@reduxjs/toolkit'

import gamesReducer, {
  fetchGames
} from '../redux/slices/gamesSlice'

import { getGames } from '../services/rawgApi'

jest.mock('../services/rawgApi', () => ({
  getGames: jest.fn()
}))

describe('Redux - Catálogo de videojuegos', () => {
  const params = { page: 1, page_size: 12 }

  const response = {
    results: [
      { id: 1, name: 'Videojuego de prueba' }
    ],
    count: 1,
    hasNext: false,
    hasPrevious: false
  }

  test('Inicializa el catálogo correctamente', () => {
    const state = gamesReducer(undefined, {
      type: 'unknown'
    })

    expect(state.items).toEqual([])
    expect(state.status).toBe('idle')
    expect(state.error).toBeNull()
  })

  test('Gestiona el estado de carga', () => {
    const state = gamesReducer(
      undefined,
      fetchGames.pending('request-1', params)
    )

    expect(state.status).toBe('loading')
    expect(state.requestId).toBe('request-1')
  })

  test('Almacena los videojuegos recibidos', () => {
    const initialState = gamesReducer(
      undefined,
      fetchGames.pending('request-1', params)
    )

    const state = gamesReducer(
      initialState,
      fetchGames.fulfilled(response, 'request-1', params)
    )

    expect(state.status).toBe('succeeded')
    expect(state.items).toEqual(response.results)
    expect(state.count).toBe(1)
    expect(state.hasNext).toBe(false)
    expect(state.hasPrevious).toBe(false)
    expect(state.requestId).toBeNull()
  })

  test('Gestiona errores de la petición', () => {
    const initialState = gamesReducer(
      undefined,
      fetchGames.pending('request-1', params)
    )

    const state = gamesReducer(
      initialState,
      fetchGames.rejected(
        new Error('Error de conexión'),
        'request-1',
        params
      )
    )

    expect(state.status).toBe('failed')
    expect(state.error).toBe(
      'No se pudieron cargar los videojuegos'
    )
  })

  test('Gestiona peticiones canceladas', () => {
    const initialState = gamesReducer(
      undefined,
      fetchGames.pending('request-1', params)
    )

    const state = gamesReducer(
      initialState,
      fetchGames.rejected(
        { name: 'AbortError', message: 'Cancelada' },
        'request-1',
        params
      )
    )

    expect(state.status).toBe('idle')
    expect(state.error).toBeNull()
  })

  test('Ignora respuestas de peticiones anteriores', () => {
    const initialState = gamesReducer(
      undefined,
      fetchGames.pending('request-2', params)
    )

    const state = gamesReducer(
      initialState,
      fetchGames.fulfilled(response, 'request-1', params)
    )

    expect(state.status).toBe('loading')
    expect(state.items).toEqual([])
  })

  test('Ignora errores de peticiones anteriores', () => {
    const initialState = gamesReducer(
      undefined,
      fetchGames.pending('request-2', params)
    )

    const state = gamesReducer(
      initialState,
      fetchGames.rejected(
        new Error('Error anterior'),
        'request-1',
        params
      )
    )

    expect(state.status).toBe('loading')
    expect(state.error).toBeNull()
  })

  test('Ejecuta correctamente la petición asíncrona', async () => {
    getGames.mockResolvedValueOnce(response)

    const store = configureStore({
      reducer: { games: gamesReducer }
    })

    await store.dispatch(fetchGames(params))

    expect(getGames).toHaveBeenCalledWith(
      params,
      expect.anything()
    )

    expect(store.getState().games.items).toEqual(
      response.results
    )

    expect(store.getState().games.status).toBe('succeeded')
  })
})