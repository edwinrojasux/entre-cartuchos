import axios from 'axios'

const api = axios.create({
  baseURL: '/api/rawg',
  timeout: 20000
})

export const getGames = async (params = {}, signal) => {
  const { data } = await api.get('/games', { params, signal })
  return data
}

export const getGameDetails = async (id, signal) => {
  const { data } = await api.get(`/games/${id}`, { signal })
  return data
}

const getAllOptions = async (endpoint, signal) => {
  const options = []
  let page = 1
  let hasNext = true

  while (hasNext) {
    const { data } = await api.get(endpoint, {
      params: {
        page,
        page_size: 40
      },
      signal
    })

    options.push(...data.results)
    hasNext = data.hasNext
    page++
  }

  return options
}

export const getGenres = (signal) => {
  return getAllOptions('/genres', signal)
}

export const getPlatforms = (signal) => {
  return getAllOptions('/platforms', signal)
}