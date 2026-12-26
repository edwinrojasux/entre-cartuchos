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

import * as catalogHooks from '../hooks/useCatalogOptions'

import {
  getGenres,
  getPlatforms
} from '../services/rawgApi'

const useCatalogOptions =
  catalogHooks.useCatalogOptions ?? catalogHooks.default

jest.mock('../services/rawgApi', () => ({
  getGenres: jest.fn(),
  getPlatforms: jest.fn()
}))

const genres = [
  { id: 4, name: 'Acción' },
  { id: 3, name: 'Aventura' }
]

const platforms = [
  { id: 83, name: 'Nintendo 64' },
  { id: 27, name: 'PlayStation' }
]

beforeEach(() => {
  getGenres.mockReset()
  getPlatforms.mockReset()
})

describe('Custom Hook - useCatalogOptions', () => {
  test('Carga correctamente géneros y plataformas', async () => {
    getGenres.mockResolvedValue(genres)
    getPlatforms.mockResolvedValue(platforms)

    const { result } = renderHook(
      () => useCatalogOptions()
    )

    await waitFor(() => {
      expect(result.current.status).toBe('succeeded')
    })

    expect(result.current.genres).toEqual(genres)
    expect(result.current.platforms).toEqual(platforms)
    expect(result.current.error).toBeNull()
  })

  test('Gestiona errores al cargar los filtros', async () => {
    getGenres.mockRejectedValue(
      new Error('Error de conexión')
    )

    getPlatforms.mockResolvedValue(platforms)

    const { result } = renderHook(
      () => useCatalogOptions()
    )

    await waitFor(() => {
      expect(result.current.status).toBe('failed')
    })

    expect(result.current.error).toBe(
      'No se pudieron cargar los filtros'
    )
  })

  test('Permite reintentar la carga de los filtros', async () => {
    getGenres
      .mockRejectedValueOnce(new Error('Error de conexión'))
      .mockResolvedValueOnce(genres)

    getPlatforms.mockResolvedValue(platforms)

    const { result } = renderHook(
      () => useCatalogOptions()
    )

    await waitFor(() => {
      expect(result.current.status).toBe('failed')
    })

    act(() => {
      result.current.retry()
    })

    await waitFor(() => {
      expect(result.current.status).toBe('succeeded')
    })

    expect(result.current.genres).toEqual(genres)
    expect(result.current.platforms).toEqual(platforms)
    expect(result.current.error).toBeNull()
  })

  test('Cancela las peticiones al desmontar el hook', () => {
    getGenres.mockImplementation(
      () => new Promise(() => {})
    )

    getPlatforms.mockImplementation(
      () => new Promise(() => {})
    )

    const { unmount } = renderHook(
      () => useCatalogOptions()
    )

    const genresSignal = getGenres.mock.calls[0][0]
    const platformsSignal = getPlatforms.mock.calls[0][0]

    expect(genresSignal.aborted).toBe(false)
    expect(platformsSignal.aborted).toBe(false)

    unmount()

    expect(genresSignal.aborted).toBe(true)
    expect(platformsSignal.aborted).toBe(true)
  })
})