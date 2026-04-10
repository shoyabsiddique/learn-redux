# Redux Tutorial

This folder contains three progressively sophisticated examples to teach Redux:

- **Beginner** — `beginner/` shows the raw Redux API (`createStore`, `dispatch`, `subscribe`) and how a component can subscribe to the store without `react-redux`.
- **Intermediate** — `intermediate/` uses **Redux Toolkit** `createSlice` and `configureStore` plus `react-redux` hooks (`useSelector`, `useDispatch`). This is the recommended pattern for most apps.
- **Advanced** — `advanced/` demonstrates `createAsyncThunk`, `extraReducers`, and a small middleware logger to show async lifecycles and middleware behavior.

How to try:

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open the app in the browser and use the tutorial panel to switch between examples.

Each example is intentionally small and heavily commented to help learners focus on the concepts before moving to real apps.
