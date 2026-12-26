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

import * as detailHooks from '../hooks/useGameDetails'
import { getGameDetails } from '../services/rawgApi'

const useGameDetails =
  detailHooks.useGameDetails ?? detailHooks.default

jest.mock('../services/rawgApi', () => ({
  getGameDetails: jest.fn()
}))

const game = {
  id: 3328,
  name: 'The Witcher 3: Wild Hunt',
  rating: 4.6,
  released: '2015-05-18'
}

beforeEach(() => {
  getGameDetails.mockReset()
})

describe('Custom Hook - useGameDetails', () => {
  test('Carga los detalles de un videojuego', async () => {
    getGameDetails.mockResolvedValue(game)

    const { result } = renderHook(
      () => useGameDetails('3328')
    )

    await waitFor(() => {
      expect(result.current.status).toBe('succeeded')
    })

    expect(result.current.game).toEqual(game)
    expect(result.current.error).toBeNull()

    expect(getGameDetails).toHaveBeenCalledWith(
      '3328',
      expect.anything()
    )
  })

  test('Rechaza identificadores no válidos', () => {
    const { result } = renderHook(
      () => useGameDetails('invalid')
    )

    expect(result.current.status).toBe('failed')
    expect(result.current.error).toBe('Videojuego no válido')
    expect(getGameDetails).not.toHaveBeenCalled()
  })

  test('Gestiona errores de conexión', async () => {
    getGameDetails.mockRejectedValue(
      new Error('Error de conexión')
    )

    const { result } = renderHook(
      () => useGameDetails('3328')
    )

    await waitFor(() => {
      expect(result.current.status).toBe('failed')
    })

    expect(result.current.error).toBe(
      'No se pudo cargar el videojuego'
    )
  })

  test('Permite reintentar una petición fallida', async () => {
    getGameDetails
      .mockRejectedValueOnce(new Error('Error de conexión'))
      .mockResolvedValueOnce(game)

    const { result } = renderHook(
      () => useGameDetails('3328')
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

    expect(result.current.game).toEqual(game)
  })

  test('Actualiza los detalles cuando cambia el identificador', async () => {
    const secondGame = {
      id: 3498,
      name: 'Grand Theft Auto V'
    }

    getGameDetails
      .mockResolvedValueOnce(game)
      .mockResolvedValueOnce(secondGame)

    const { result, rerender } = renderHook(
      ({ id }) => useGameDetails(id),
      { initialProps: { id: '3328' } }
    )

    await waitFor(() => {
      expect(result.current.game).toEqual(game)
    })

    rerender({ id: '3498' })

    await waitFor(() => {
      expect(result.current.game).toEqual(secondGame)
    })
  })

  test('Cancela la petición al desmontar el hook', () => {
    getGameDetails.mockImplementation(
      () => new Promise(() => {})
    )

    const { unmount } = renderHook(
      () => useGameDetails('3328')
    )

    const signal = getGameDetails.mock.calls[0][1]

    expect(signal.aborted).toBe(false)

    unmount()

    expect(signal.aborted).toBe(true)
  })
})