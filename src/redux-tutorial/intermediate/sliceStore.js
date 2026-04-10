import { configureStore, createSlice } from '@reduxjs/toolkit'

// createSlice bundles action types, action creators, and the reducer.
// This is the standard recommended approach for Redux apps.
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment(state) {
      state.value += 1
    },
    decrement(state) {
      state.value -= 1
    },
    addBy(state, action) {
      state.value += action.payload
    },
  },
})

export const { increment, decrement, addBy } = counterSlice.actions

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
})
