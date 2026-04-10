import React, { useState } from 'react'
import beginnerStore from './beginner/store.js?raw'
import beginnerComp from './beginner/BeginnerCounter.jsx?raw'
import intermediateSlice from './intermediate/sliceStore.js?raw'
import intermediateComp from './intermediate/IntermediateCounter.jsx?raw'
import advancedStore from './advanced/advancedStore.js?raw'
import advancedComp from './advanced/AdvancedCounter.jsx?raw'
import './tutorial.css'

// A compact stepper that walks a beginner through Redux concepts.
export default function TutorialStepper() {
  const steps = [
    {
      id: 'intro',
      title: 'What is Redux?',
      content:
        'Redux is a predictable state container: a single store holds app state. Actions describe "what happened" and reducers compute the next state.'
    },
    {
      id: 'store-actions-reducers',
      title: 'Store, Actions, Reducers (Visual)',
      content: (
        <div className="diagram">
          <div className="box">UI</div>
          <div className="arrow">→</div>
          <div className="box">dispatch(action)</div>
          <div className="arrow">→</div>
          <div className="box">reducer(prevState, action)</div>
          <div className="arrow">→</div>
          <div className="box">new state (store)</div>
        </div>
      )
    },
    {
      id: 'beginner',
      title: 'Beginner Walkthrough (store)',
      content:
        'This example shows the store, action creators, and a component that subscribes to the store manually. Read the code and try the UI counter.' ,
      code: beginnerStore,
      exampleCode: beginnerComp,
    },
    {
      id: 'intermediate',
      title: 'Intermediate (Redux Toolkit + react-redux)',
      content:
        'Redux Toolkit reduces boilerplate. The React-Redux hooks (`useSelector`, `useDispatch`) make connecting components easy.',
      code: intermediateSlice,
      exampleCode: intermediateComp,
    },
    {
      id: 'advanced',
      title: 'Advanced (async thunks + middleware)',
      content:
        'Use `createAsyncThunk` for async flows and middleware for cross-cutting concerns like logging.',
      code: advancedStore,
      exampleCode: advancedComp,
    },
    {
      id: 'next-steps',
      title: 'Next steps & tips',
      content: (
        <ul>
          <li>Open the browser console to inspect middleware logs in the Advanced demo.</li>
          <li>Try modifying reducer logic and see the UI update.</li>
          <li>Read the official Redux Toolkit docs for patterns and best practices.</li>
        </ul>
      )
    }
  ]

  const [index, setIndex] = useState(0)
  const step = steps[index]

  return (
    <div className="tutorial">
      <h3>Tutorial: {step.title}</h3>
      <div className="tutorial-body">
        <div className="tutorial-left">
          <div className="tutorial-content">{step.content}</div>
          {step.code && (
            <div>
              <h4>Key file</h4>
              <pre className="code-block">{step.code}</pre>
            </div>
          )}
          {step.exampleCode && (
            <div>
              <h4>Component</h4>
              <pre className="code-block">{step.exampleCode}</pre>
            </div>
          )}
        </div>
        <div className="tutorial-right">
          <div className="progress">Step {index + 1} / {steps.length}</div>
          <div className="nav">
            <button onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index===0}>Previous</button>
            <button onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))} disabled={index===steps.length-1}>Next</button>
          </div>
        </div>
      </div>
    </div>
  )
}
