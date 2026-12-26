import { configureStore } from '@reduxjs/toolkit'
import gamesReducer from './slices/gamesSlice'
import collectionReducer from './slices/collectionSlice'

const STORAGE_KEY = 'entre-cartuchos-collection'

const loadCollection = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '[]'
    )

    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export const createAppStore = (preloadedState) => {
  return configureStore({
    reducer: {
      games: gamesReducer,
      collection: collectionReducer
    },
    preloadedState
  })
}

const store = createAppStore({
  collection: {
    items: loadCollection()
  }
})

let previousCollection = store.getState().collection.items

store.subscribe(() => {
  const collection = store.getState().collection.items

  if (collection !== previousCollection) {
    previousCollection = collection

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(collection)
      )
    } catch {
      // La aplicación seguirá funcionando sin almacenamiento.
    }
  }
})

export default store