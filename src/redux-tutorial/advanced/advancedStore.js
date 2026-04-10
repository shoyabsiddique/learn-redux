import { configureStore, createSlice, createAsyncThunk, getDefaultMiddleware } from '@reduxjs/toolkit'

// A simple async thunk that simulates fetching data (e.g., from an API).
export const fetchRandom = createAsyncThunk('counter/fetchRandom', async () => {
  // Simulate network delay and random number result
  await new Promise((r) => setTimeout(r, 750))
  return Math.floor(Math.random() * 10)
})

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0, loading: false },
  reducers: {
    increment(state) {
      state.value += 1
    },
    decrement(state) {
      state.value -= 1
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRandom.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchRandom.fulfilled, (state, action) => {
        state.loading = false
        state.value += action.payload
      })
      .addCase(fetchRandom.rejected, (state) => {
        state.loading = false
      })
  },
})

export const { increment, decrement } = counterSlice.actions

// A tiny logger middleware to illustrate middleware behavior in Redux.
const logger = (storeAPI) => (next) => (action) => {
  // In production you wouldn't log everything; this is for learning.
  // Demonstrates that middleware wraps dispatch and can inspect actions/state.
  // eslint-disable-next-line no-console
  console.log('dispatching', action)
  const result = next(action)
  // eslint-disable-next-line no-console
  console.log('next state', storeAPI.getState())
  return result
}

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
})
