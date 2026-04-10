**Redux Tutorial — Beginner Friendly Guide**

This document explains how Redux works in the three demonstration implementations included with this project: Beginner, Intermediate, and Advanced. Each section contains a plain-language explanation, a pictorial Mermaid diagram, and links to the example files so a complete beginner can follow along.

**How to run**:

- Install dependencies: `npm install`
- Start the dev server: `npm run dev`
- Open the app and open the Redux Tutorial panel.

**Core concepts (plain English)**
- **Store**: a single JavaScript object that holds the app state. Think of it as the source of truth.
- **Actions**: plain objects that describe something that happened (for example `{ type: 'increment' }`).
- **Reducers**: pure functions that take the previous state and an action and return the next state.
- **Dispatch**: the act of sending an action to the store so the reducer can update state.
- **Subscribe / Selectors**: ways to read state and re-render UI when state changes.
- **Middleware / Thunks**: code that intercepts actions to add behaviors like logging or async operations.

**Beginner (recommended modern beginner pattern)**

- Files: [src/redux-tutorial/beginner/store.js](src/redux-tutorial/beginner/store.js) and [src/redux-tutorial/beginner/BeginnerCounter.jsx](src/redux-tutorial/beginner/BeginnerCounter.jsx)

Explanation:
- This example intentionally keeps the reducer small so learners can see the three building blocks: action creators (`increment`/`decrement`), a reducer that computes the next state, and a store created with Redux Toolkit's `configureStore`.
- The React component subscribes to the store directly and updates its local state when the store changes. This shows what the store does under the hood before introducing `react-redux` conveniences.

Flow diagram (Beginner):

```mermaid
flowchart LR
  UI[User clicks button] -->|calls| Component[BeginnerCounter]
  Component -->|dispatch| StoreAPI[store.dispatch]
  StoreAPI -->|invokes| Reducer[counterReducer]
  Reducer -->|returns new state| Store[Redux Store]
  Store -->|notifies| Subscriber[Component subscribe]
  Subscriber -->|updates| UI
```

Key takeaways:
- The store is the central place state lives.
- Dispatching an action triggers the reducer to compute the new state.
- Subscribers (the UI) react to state changes and re-render.

**Intermediate (Redux Toolkit + react-redux)**

- Files: [src/redux-tutorial/intermediate/sliceStore.js](src/redux-tutorial/intermediate/sliceStore.js) and [src/redux-tutorial/intermediate/IntermediateCounter.jsx](src/redux-tutorial/intermediate/IntermediateCounter.jsx)

Explanation:
- This example uses Redux Toolkit's `createSlice` to bundle action types, action creators, and the reducer together. `configureStore` wires everything and adds sensible defaults (like DevTools and middleware).
- The React UI uses `react-redux` hooks (`useDispatch`, `useSelector`) which remove the need to manually subscribe and keep local component state in sync.

Flow diagram (Intermediate):

```mermaid
flowchart LR
  UI[User clicks button] -->|calls| Component[Counter (useDispatch)]
  Component -->|dispatch(action)| StoreAPI[store.dispatch configured by RTK]
  StoreAPI -->|runs reducer| SliceReducer[createSlice reducer]
  SliceReducer -->|new state| Store[Redux Store]
  Store -->|react-redux| Component2[useSelector updates component]
  Component2 -->|renders| UI
```

Key takeaways:
- `createSlice` reduces boilerplate and groups related logic.
- `react-redux` hooks connect React components to the store with minimal glue.

**Advanced (async thunks + middleware)**

- Files: [src/redux-tutorial/advanced/advancedStore.js](src/redux-tutorial/advanced/advancedStore.js) and [src/redux-tutorial/advanced/AdvancedCounter.jsx](src/redux-tutorial/advanced/AdvancedCounter.jsx)

Explanation:
- This example introduces `createAsyncThunk`, which makes handling async operations declarative. A thunk dispatches lifecycle actions (pending / fulfilled / rejected) that reducers handle via `extraReducers`.
- A small logger middleware demonstrates how middleware can inspect or modify actions and state.

Flow diagram (Advanced):

```mermaid
flowchart LR
  UI[User clicks "Fetch random"] -->|calls| Component[Advanced Counter]
  Component -->|dispatch(fetchRandom())| ThunkMiddleware[thunk middleware]
  ThunkMiddleware -->|start async| AsyncOp[simulate API]
  AsyncOp -->|on success| ThunkMiddleware
  ThunkMiddleware -->|dispatch fulfilled action| Store
  Store -->|extraReducers handle| Reducer
  Reducer -->|update| StoreState[store state]
  StoreState -->|react-redux| Component2[useSelector]
  Component2 -->|renders| UI
  Middleware[logger] -.->|logs actions/state| Console
```

Key takeaways:
- Use thunks for async logic; reducers remain pure and only respond to dispatched actions.
- Middleware enables cross-cutting concerns (logging, crash reporting, analytics).

**Comparisons & Teaching Tips**
- Beginner: Great for explaining the *mechanics* — what the store does and how dispatch/subscribe work. Use this to demystify the flow.
- Intermediate: Show how Toolkit reduces boilerplate and is what most apps should use today.
- Advanced: Use to explain real-world patterns: async data loading, optimistic updates, middleware.

**Glossary (one-line definitions)**
- **Action**: an object describing what happened.
- **Reducer**: a function that returns the next state.
- **Store**: holds state and accepts dispatched actions.
- **Dispatch**: send an action to the store.
- **Thunk**: a function that returns another function that can perform async work and dispatch actions.
- **Middleware**: code that wraps dispatch to add extra behavior.

If you'd like, I can:
- Add a side-by-side legacy `createStore` snippet (for historic comparison).
- Render the Mermaid diagrams into images and add them to the repo for presentation slides.
- Create an interactive stepper that highlights lines of code as you follow the diagrams.
