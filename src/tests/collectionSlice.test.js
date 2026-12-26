import { describe, test, expect } from '@jest/globals'

import collectionReducer, {
  addGame,
  removeGame,
  updateStatus,
  toggleFavorite
} from '../redux/slices/collectionSlice'

describe('Redux - Colección de videojuegos', () => {
  const game = {
    id: 1,
    name: 'Videojuego de prueba',
    released: '1998-11-21',
    rating: 4.5,
    platforms: [],
    genres: []
  }

  test('Inicializa una colección vacía', () => {
    const state = collectionReducer(undefined, {
      type: 'unknown'
    })

    expect(state.items).toEqual([])
  })

  test('Agrega un videojuego a la colección', () => {
    const state = collectionReducer(undefined, addGame(game))

    expect(state.items).toHaveLength(1)
    expect(state.items[0].id).toBe(1)
    expect(state.items[0].status).toBe('pending')
  })

  test('Evita agregar videojuegos duplicados', () => {
    const initialState = collectionReducer(
      undefined,
      addGame(game)
    )

    const state = collectionReducer(
      initialState,
      addGame(game)
    )

    expect(state.items).toHaveLength(1)
  })

  test('Elimina un videojuego de la colección', () => {
    const initialState = collectionReducer(
      undefined,
      addGame(game)
    )

    const state = collectionReducer(
      initialState,
      removeGame(1)
    )

    expect(state.items).toHaveLength(0)
  })

  test('Actualiza el estado a jugando', () => {
    const initialState = collectionReducer(
      undefined,
      addGame(game)
    )

    const state = collectionReducer(
      initialState,
      updateStatus({ id: 1, status: 'playing' })
    )

    expect(state.items[0].status).toBe('playing')
  })

  test('Actualiza el estado a completado', () => {
    const initialState = collectionReducer(
      undefined,
      addGame(game)
    )

    const state = collectionReducer(
      initialState,
      updateStatus({ id: 1, status: 'completed' })
    )

    expect(state.items[0].status).toBe('completed')
  })

  test('Rechaza estados no válidos', () => {
    const initialState = collectionReducer(
      undefined,
      addGame(game)
    )

    const state = collectionReducer(
      initialState,
      updateStatus({ id: 1, status: 'invalid' })
    )

    expect(state.items[0].status).toBe('pending')
  })

  test('Marca un videojuego como favorito', () => {
    const initialState = collectionReducer(
      undefined,
      addGame(game)
    )

    const state = collectionReducer(
      initialState,
      toggleFavorite(game)
    )

    expect(state.items[0].favorite).toBe(true)
  })

  test('Quita un videojuego de favoritos', () => {
    const initialState = collectionReducer(
      undefined,
      toggleFavorite(game)
    )

    const state = collectionReducer(
      initialState,
      toggleFavorite(game)
    )

    expect(state.items[0].favorite).toBe(false)
  })

  test('Agrega a la colección al marcar un juego nuevo como favorito', () => {
    const state = collectionReducer(
      undefined,
      toggleFavorite(game)
    )

    expect(state.items).toHaveLength(1)
    expect(state.items[0].favorite).toBe(true)
    expect(state.items[0].status).toBe('pending')
  })
})