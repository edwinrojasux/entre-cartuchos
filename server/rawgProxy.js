import axios from 'axios'

const allowedRoutes = /^\/(games(\/\d+)?|genres|platforms)\/?$/

const allowedParams = [
  'search',
  'page',
  'page_size',
  'genres',
  'platforms',
  'dates',
  'ordering'
]

export async function requestRawg({
  method,
  pathname,
  searchParams,
  apiKey
}) {
  if (method !== 'GET' || !allowedRoutes.test(pathname)) {
    return {
      status: 404,
      body: { error: 'Ruta no disponible' }
    }
  }

  if (!apiKey) {
    return {
      status: 500,
      body: { error: 'API Key no configurada' }
    }
  }

  const params = {}

  for (const name of allowedParams) {
    if (searchParams.has(name)) {
      params[name] = searchParams.get(name)
    }
  }

  try {
    const response = await axios.get(
      `https://api.rawg.io/api${pathname}`,
      {
        params: {
          ...params,
          key: apiKey
        },
        timeout: 15000,
        maxRedirects: 0
      }
    )

    const { next, previous, ...data } = response.data

    return {
      status: 200,
      body: {
        ...data,
        hasNext: Boolean(next),
        hasPrevious: Boolean(previous)
      }
    }
  } catch {
    return {
      status: 502,
      body: {
        error: 'No se pudo consultar RAWG'
      }
    }
  }
}