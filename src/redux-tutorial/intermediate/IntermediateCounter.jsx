import React from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import { store, increment, decrement, addBy } from './sliceStore'

// A presentational component that uses React-Redux hooks to read and update state.
function Counter() {
  const value = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div style={{ border: '1px solid #cfe', padding: 12 }}>
      <h3>Intermediate: Redux Toolkit + React-Redux hooks</h3>
      <p style={{ margin: 6 }}>
        Uses <code>createSlice</code>, <code>configureStore</code>, and the
        convenient <code>useSelector</code>/<code>useDispatch</code> hooks.
      </p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button onClick={() => dispatch(decrement())}>-</button>
        <strong>Count: {value}</strong>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
      <div style={{ marginTop: 8 }}>
        <button onClick={() => dispatch(addBy(5))}>Add 5</button>
      </div>
    </div>
  )
}

// The component exported here wraps the example with its Provider so it can be mounted anywhere.
export default function IntermediateCounterExample() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  )
}
