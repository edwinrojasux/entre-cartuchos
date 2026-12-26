import { createSlice } from '@reduxjs/toolkit'

const createEntry = (game) => ({
  id: game.id,
  name: game.name,
  background_image: game.background_image ?? null,
  released: game.released ?? null,
  rating: game.rating ?? 0,
  platforms: (game.platforms ?? []).map(({ platform }) => ({
    platform: {
      id: platform.id,
      name: platform.name
    }
  })),
  genres: (game.genres ?? []).map(({ id, name }) => ({
    id,
    name
  })),
  status: 'pending',
  favorite: false
})

const collectionSlice = createSlice({
  name: 'collection',

  initialState: {
    items: []
  },

  reducers: {
    addGame: (state, action) => {
      const game = action.payload

      if (!state.items.some((item) => item.id === game.id)) {
        state.items.push(createEntry(game))
      }
    },

    removeGame: (state, action) => {
      state.items = state.items.filter(
        (game) => game.id !== action.payload
      )
    },

    updateStatus: (state, action) => {
      const { id, status } = action.payload
      const game = state.items.find((item) => item.id === id)

      const validStatuses = ['pending', 'playing', 'completed']

      if (game && validStatuses.includes(status)) {
        game.status = status
      }
    },

    toggleFavorite: (state, action) => {
      const game = action.payload
      const existing = state.items.find(
        (item) => item.id === game.id
      )

      if (existing) {
        existing.favorite = !existing.favorite
      } else {
        state.items.push({
          ...createEntry(game),
          favorite: true
        })
      }
    }
  }
})

export const {
  addGame,
  removeGame,
  updateStatus,
  toggleFavorite
} = collectionSlice.actions

export default collectionSlice.reducer