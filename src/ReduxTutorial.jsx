import React, { useState } from 'react'
import BeginnerCounter from './redux-tutorial/beginner/BeginnerCounter'
import IntermediateCounter from './redux-tutorial/intermediate/IntermediateCounter'
import AdvancedCounter from './redux-tutorial/advanced/AdvancedCounter'
import TutorialStepper from './redux-tutorial/TutorialStepper'

// Simple wrapper UI to switch between the three tutorial implementations.
export default function ReduxTutorial() {
  const [tab, setTab] = useState('beginner')

  return (
    <div className="tutorial-container tutorial-wrapper">
      <h2>Redux Tutorial (Beginner → Intermediate → Advanced)</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <button onClick={() => setTab('beginner')}>Beginner</button>
        <button onClick={() => setTab('intermediate')}>Intermediate</button>
        <button onClick={() => setTab('advanced')}>Advanced</button>
        <button onClick={() => setTab('tutorial')}>Tutorial</button>
      </div>

      <div>
        {tab === 'beginner' && <BeginnerCounter />}
        {tab === 'intermediate' && <IntermediateCounter />}
        {tab === 'advanced' && <AdvancedCounter />}
        {tab === 'tutorial' && <TutorialStepper />}
      </div>

      <p style={{ marginTop: 16, opacity: 0.8 }}>
        Tip: Open the browser devtools console for the advanced example to see
        middleware logs when actions are dispatched.
      </p>
    </div>
  )
}
