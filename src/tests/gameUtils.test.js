import { describe, test, expect } from '@jest/globals'

import {
  getReleaseYear,
  formatPlatforms,
  formatRating,
  getDateRange
} from '../utils/gameUtils'

describe('Obtener año de lanzamiento', () => {
  test('Extrae correctamente el año', () => {
    expect(getReleaseYear('1998-11-21')).toBe('1998')
  })

  test('Gestiona fechas no disponibles', () => {
    expect(getReleaseYear(null)).toBe('Sin fecha')
    expect(getReleaseYear('')).toBe('Sin fecha')
  })
})

describe('Formatear plataformas', () => {
  test('Muestra una plataforma', () => {
    expect(
      formatPlatforms([
        { platform: { name: 'Nintendo 64' } }
      ])
    ).toBe('Nintendo 64')
  })

  test('Muestra dos plataformas', () => {
    expect(
      formatPlatforms([
        { platform: { name: 'PC' } },
        { platform: { name: 'PlayStation 5' } }
      ])
    ).toBe('PC, PlayStation 5')
  })

  test('Resume más de dos plataformas', () => {
    expect(
      formatPlatforms([
        { platform: { name: 'PC' } },
        { platform: { name: 'PlayStation 5' } },
        { platform: { name: 'Xbox One' } }
      ])
    ).toBe('PC, PlayStation 5 +1')
  })

  test('Gestiona videojuegos sin plataformas', () => {
    expect(formatPlatforms([])).toBe('Sin plataforma')
  })
})

describe('Formatear calificaciones', () => {
  test('Formatea correctamente una calificación', () => {
    expect(formatRating(4.56)).toBe('4,6')
  })

  test('Gestiona calificaciones no disponibles', () => {
    expect(formatRating(0)).toBe('Sin calificar')
    expect(formatRating(null)).toBe('Sin calificar')
    expect(formatRating(NaN)).toBe('Sin calificar')
  })
})

describe('Filtros por fecha de lanzamiento', () => {
  test('Obtiene el rango de videojuegos retro', () => {
    expect(getDateRange('retro')).toBe(
      '1950-01-01,2005-12-31'
    )
  })

  test('Obtiene el rango de videojuegos modernos', () => {
    const currentYear = new Date().getFullYear()

    expect(getDateRange('modern')).toBe(
      `2006-01-01,${currentYear}-12-31`
    )
  })

  test('Obtiene el rango de un año específico', () => {
    expect(getDateRange('all', '1998')).toBe(
      '1998-01-01,1998-12-31'
    )
  })

  test('No aplica fechas cuando se seleccionan todos', () => {
    expect(getDateRange('all')).toBe('')
  })
})