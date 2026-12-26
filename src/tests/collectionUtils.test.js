import { describe, test, expect } from '@jest/globals'
import { getCollectionStats } from '../utils/collectionUtils'

describe('Estadísticas de la colección', () => {
  const games = [
    {
      id: 1,
      status: 'pending',
      favorite: true,
      released: '1998-11-21'
    },
    {
      id: 2,
      status: 'playing',
      favorite: false,
      released: '2017-03-03'
    },
    {
      id: 3,
      status: 'completed',
      favorite: true,
      released: '2023-05-12'
    }
  ]

  test('Gestiona una colección vacía', () => {
    expect(getCollectionStats([])).toEqual({
      total: 0,
      pending: 0,
      playing: 0,
      completed: 0,
      favorites: 0,
      retro: 0,
      modern: 0,
      unknown: 0,
      completionRate: 0
    })
  })

  test('Cuenta todos los videojuegos', () => {
    expect(getCollectionStats(games).total).toBe(3)
  })

  test('Cuenta los videojuegos por estado', () => {
    const stats = getCollectionStats(games)

    expect(stats.pending).toBe(1)
    expect(stats.playing).toBe(1)
    expect(stats.completed).toBe(1)
  })

  test('Cuenta correctamente los favoritos', () => {
    expect(getCollectionStats(games).favorites).toBe(2)
  })

  test('Clasifica videojuegos retro y modernos', () => {
    const stats = getCollectionStats(games)

    expect(stats.retro).toBe(1)
    expect(stats.modern).toBe(2)
  })

  test('Calcula el porcentaje de juegos completados', () => {
    expect(getCollectionStats(games).completionRate).toBe(33)
  })

  test('Gestiona videojuegos sin fecha de lanzamiento', () => {
    const stats = getCollectionStats([
      {
        id: 4,
        status: 'pending',
        favorite: false,
        released: null
      }
    ])

    expect(stats.unknown).toBe(1)
    expect(stats.retro).toBe(0)
    expect(stats.modern).toBe(0)
  })
})