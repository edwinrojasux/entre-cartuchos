import { getReleaseYear, RETRO_LAST_YEAR } from './gameUtils'

export const getCollectionStats = (games = []) => {
  const stats = {
    total: games.length,
    pending: 0,
    playing: 0,
    completed: 0,
    favorites: 0,
    retro: 0,
    modern: 0,
    unknown: 0,
    completionRate: 0
  }

  for (const game of games) {
    if (['pending', 'playing', 'completed'].includes(game.status)) {
      stats[game.status]++
    }

    if (game.favorite) {
      stats.favorites++
    }

    const year = Number(getReleaseYear(game.released))

    if (!Number.isInteger(year) || year <= 0) {
      stats.unknown++
    } else if (year <= RETRO_LAST_YEAR) {
      stats.retro++
    } else {
      stats.modern++
    }
  }

  stats.completionRate = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0

  return stats
}