export const STATUS_LABELS = {
  pending: 'Pendiente',
  playing: 'Jugando',
  completed: 'Completado'
}

export const RETRO_LAST_YEAR = 2005

export const getReleaseYear = (date) => {
  if (!date || typeof date !== 'string') {
    return 'Sin fecha'
  }

  return date.slice(0, 4)
}

export const formatPlatforms = (platforms = []) => {
  const names = (platforms ?? [])
    .map((item) => item.platform?.name)
    .filter(Boolean)

  if (!names.length) return 'Sin plataforma'

  const visible = names.slice(0, 2).join(', ')
  const remaining = names.length - 2

  return remaining > 0
    ? `${visible} +${remaining}`
    : visible
}

export const formatRating = (rating) => {
  if (typeof rating !== 'number' || !Number.isFinite(rating) || rating <= 0) {
    return 'Sin calificar'
  }

  return rating.toFixed(1).replace('.', ',')
}

export const getDateRange = (era = 'all', year = '') => {
  if (/^\d{4}$/.test(year)) {
    return `${year}-01-01,${year}-12-31`
  }

  if (era === 'retro') {
    return `1950-01-01,${RETRO_LAST_YEAR}-12-31`
  }

  if (era === 'modern') {
    const currentYear = new Date().getFullYear()

    return `${RETRO_LAST_YEAR + 1}-01-01,${currentYear}-12-31`
  }

  return ''
}