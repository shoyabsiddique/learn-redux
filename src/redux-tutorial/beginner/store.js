// NOTE: `createStore` from Redux is effectively deprecated in favor of
// Redux Toolkit's `configureStore`. For learning purposes we show the
// modern, recommended approach below. If you want to explicitly teach the
// legacy raw store API, keep the previous `createStore` version as a separate
// example. See: https://redux.js.org/introduction/why-rtk-is-redux-today
import { configureStore } from '@reduxjs/toolkit'

// A very small reducer for a counter. This demonstrates the three Redux
// fundamentals: actions, reducers, and the store. We still keep the reducer
// shape simple so learners can map it to the raw Redux concepts.
function counterReducer(state = { value: 0 }, action) {
  switch (action.type) {
    case 'increment':
      return { ...state, value: state.value + 1 }
    case 'decrement':
      return { ...state, value: state.value - 1 }
    default:
      return state
  }
}

// Create the store using Redux Toolkit's `configureStore` (recommended).
// `configureStore` accepts either a reducer function or a mapping of reducers.
// It also sets up good defaults (like including Redux DevTools and sane middleware).
export const store = configureStore({ reducer: counterReducer })

// Action creators for clarity
export const increment = () => ({ type: 'increment' })
export const decrement = () => ({ type: 'decrement' })
