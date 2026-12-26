export const CONSOLE_GENERATIONS = [
  {
    id: '8-bit',
    title: '8 bits',
    description: 'Los primeros grandes clásicos de los cartuchos.',
    position: 'left top',
    platformIds: [49, 74, 26, 43, 77, 23, 31, 28]
  },
  {
    id: '16-bit',
    title: '16 bits',
    description: 'La época dorada de los videojuegos en dos dimensiones.',
    position: 'right top',
    platformIds: [79, 167, 119, 12]
  },
  {
    id: '32-64-bit',
    title: '32 / 64 bits',
    description: 'La expansión de los mundos tridimensionales.',
    position: 'left bottom',
    platformIds: [27, 107, 83, 111, 117, 24]
  },
  {
    id: 'modern',
    title: 'Actuales',
    description: 'Plataformas recientes del catálogo.',
    position: 'right bottom',
    platformIds: [187, 186, 7]
  }
]

export const getGenerationPath = (generation) => {
  const params = new URLSearchParams({
    platforms: generation.platformIds.join(',')
  })

  return `/explorar?${params}`
}