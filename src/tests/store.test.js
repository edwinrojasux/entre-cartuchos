import {
  describe,
  test,
  expect,
  jest,
  beforeEach,
  afterEach
} from '@jest/globals'

jest.mock('../services/rawgApi', () => ({
  getGames: jest.fn()
}))

const STORAGE_KEY = 'entre-cartuchos-collection'

const game = {
  id: 1,
  name: 'Videojuego de prueba',
  released: '1998-11-21',
  rating: 4.5,
  platforms: [],
  genres: []
}

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  localStorage.clear()
})

describe('Redux - Persistencia de la colección', () => {
  test('Inicializa una colección vacía sin datos guardados', async () => {
    await jest.isolateModulesAsync(async () => {
      const { default: store } = await import('../redux/store')

      expect(store.getState().collection.items).toEqual([])
    })
  })

  test('Recupera la colección guardada', async () => {
    const savedGames = [{
      ...game,
      status: 'playing',
      favorite: true
    }]

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(savedGames)
    )

    await jest.isolateModulesAsync(async () => {
      const { default: store } = await import('../redux/store')

      expect(
        store.getState().collection.items
      ).toEqual(savedGames)
    })
  })

  test('Gestiona datos guardados incorrectamente', async () => {
    localStorage.setItem(STORAGE_KEY, 'JSON inválido')

    await jest.isolateModulesAsync(async () => {
      const { default: store } = await import('../redux/store')

      expect(store.getState().collection.items).toEqual([])
    })
  })

  test('Guarda los cambios de la colección en localStorage', async () => {
    await jest.isolateModulesAsync(async () => {
      const { default: store } = await import('../redux/store')

      const {
        addGame,
        updateStatus,
        removeGame
      } = await import('../redux/slices/collectionSlice')

      store.dispatch(addGame(game))

      let savedGames = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      )

      expect(savedGames).toHaveLength(1)
      expect(savedGames[0].id).toBe(1)

      store.dispatch(
        updateStatus({ id: 1, status: 'completed' })
      )

      savedGames = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      )

      expect(savedGames[0].status).toBe('completed')

      store.dispatch(removeGame(1))

      savedGames = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      )

      expect(savedGames).toEqual([])
    })
  })
})