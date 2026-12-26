import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getGames } from '../../services/rawgApi'

export const fetchGames = createAsyncThunk(
  'games/fetchGames',
  async (params, { signal }) => {
    return await getGames(params, signal)
  }
)

const initialState = {
  items: [],
  count: 0,
  hasNext: false,
  hasPrevious: false,
  status: 'idle',
  error: null,
  requestId: null
}

const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGames.pending, (state, action) => {
        state.status = 'loading'
        state.error = null
        state.requestId = action.meta.requestId
      })
      .addCase(fetchGames.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return

        state.items = action.payload.results
        state.count = action.payload.count
        state.hasNext = action.payload.hasNext
        state.hasPrevious = action.payload.hasPrevious
        state.status = 'succeeded'
        state.requestId = null
      })
      .addCase(fetchGames.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return

        state.status = action.meta.aborted ? 'idle' : 'failed'
        state.error = action.meta.aborted
          ? null
          : 'No se pudieron cargar los videojuegos'
        state.requestId = null
      })
  }
})

export default gamesSlice.reducer