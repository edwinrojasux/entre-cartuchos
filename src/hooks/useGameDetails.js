import { useEffect, useState } from 'react'
import { getGameDetails } from '../services/rawgApi'

function useGameDetails(id) {
  const [result, setResult] = useState({
    id: null,
    game: null,
    status: 'loading',
    error: null
  })

  const [retryCount, setRetryCount] = useState(0)

  const validId = /^\d+$/.test(id ?? '')

  useEffect(() => {
    if (!validId) return

    const controller = new AbortController()

    getGameDetails(id, controller.signal)
      .then((game) => {
        if (controller.signal.aborted) return

        setResult({
          id,
          game,
          status: 'succeeded',
          error: null
        })
      })
      .catch(() => {
        if (controller.signal.aborted) return

        setResult({
          id,
          game: null,
          status: 'failed',
          error: 'No se pudo cargar el videojuego'
        })
      })

    return () => controller.abort()
  }, [id, validId, retryCount])

  const retry = () => {
    setResult({
      id,
      game: null,
      status: 'loading',
      error: null
    })

    setRetryCount((previous) => previous + 1)
  }

  if (!validId) {
    return {
      game: null,
      status: 'failed',
      error: 'Videojuego no válido',
      retry
    }
  }

  if (result.id !== id) {
    return {
      game: null,
      status: 'loading',
      error: null,
      retry
    }
  }

  return { ...result, retry }
}

export default useGameDetails