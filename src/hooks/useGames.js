import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchGames } from '../redux/slices/gamesSlice'

function useGames({
  search = '',
  genres = '',
  platforms = '',
  dates = '',
  page = 1,
  pageSize = 12,
  ordering = '-added'
} = {}) {
  const dispatch = useDispatch()
  const games = useSelector((state) => state.games)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const params = {
      page,
      page_size: pageSize,
      ordering
    }

    if (search) params.search = search
    if (genres) params.genres = genres
    if (platforms) params.platforms = platforms
    if (dates) params.dates = dates

    const request = dispatch(fetchGames(params))

    return () => request.abort()
  }, [
    dispatch,
    search,
    genres,
    platforms,
    dates,
    page,
    pageSize,
    ordering,
    retryCount
  ])

  const retry = () => {
    setRetryCount((previous) => previous + 1)
  }

  return {
    ...games,
    retry
  }
}

export default useGames