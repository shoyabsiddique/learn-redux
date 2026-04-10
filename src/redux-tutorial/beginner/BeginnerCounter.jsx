import React, { useEffect, useState } from 'react'
import { store, increment, decrement } from './store'

// BeginnerCounter shows how to use a Redux store without react-redux.
// This helps beginners understand what the store does: hold state, dispatch actions, and notify subscribers.
export default function BeginnerCounter() {
  // Local React state to mirror the Redux store value for re-rendering.
  const [value, setValue] = useState(store.getState().value)

  useEffect(() => {
    // Subscribe to the Redux store. When the store updates, update local state.
    const unsubscribe = store.subscribe(() => {
      setValue(store.getState().value)
    })
    // Clean up subscription when component unmounts.
    return unsubscribe
  }, [])

  return (
    <div style={{ border: '1px solid #ddd', padding: 12 }}>
      <h3>Beginner: Plain Redux store</h3>
      <p style={{ margin: 6 }}>
        This example uses the raw Redux store API: <code>createStore</code>,
        <code>dispatch</code>, and <code>subscribe</code>.
      </p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button onClick={() => store.dispatch(decrement())}>-</button>
        <strong>Count: {value}</strong>
        <button onClick={() => store.dispatch(increment())}>+</button>
      </div>
    </div>
  )
}
