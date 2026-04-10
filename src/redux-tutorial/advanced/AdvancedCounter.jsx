import React from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import { store, increment, decrement, fetchRandom } from './advancedStore'

function Counter() {
  const { value, loading } = useSelector((s) => s.counter)
  const dispatch = useDispatch()

  return (
    <div style={{ border: '1px solid #fcc', padding: 12 }}>
      <h3>Advanced: async thunks + middleware</h3>
      <p style={{ margin: 6 }}>
        Demonstrates <code>createAsyncThunk</code>, middleware logging, and
        extraReducers for handling async lifecycles.
      </p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button onClick={() => dispatch(decrement())}>-</button>
        <strong>Count: {value}</strong>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
      <div style={{ marginTop: 8 }}>
        <button onClick={() => dispatch(fetchRandom())} disabled={loading}>
          {loading ? 'Loading…' : 'Fetch random and add'}
        </button>
      </div>
    </div>
  )
}

export default function AdvancedCounterExample() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  )
}
