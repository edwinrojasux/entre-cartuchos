import { useEffect, useState } from 'react'
import { getGenres, getPlatforms } from '../services/rawgApi'

function useCatalogOptions() {
  const [options, setOptions] = useState({
    genres: [],
    platforms: [],
    status: 'loading',
    error: null
  })

  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      getGenres(controller.signal),
      getPlatforms(controller.signal)
    ])
      .then(([genres, platforms]) => {
        if (controller.signal.aborted) return

        setOptions({
          genres,
          platforms,
          status: 'succeeded',
          error: null
        })
      })
      .catch(() => {
        if (controller.signal.aborted) return

        setOptions({
          genres: [],
          platforms: [],
          status: 'failed',
          error: 'No se pudieron cargar los filtros'
        })
      })

    return () => controller.abort()
  }, [retryCount])

  const retry = () => {
    setOptions((previous) => ({
      ...previous,
      status: 'loading',
      error: null
    }))

    setRetryCount((previous) => previous + 1)
  }

  return { ...options, retry }
}

export default useCatalogOptions