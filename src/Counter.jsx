import { useState } from 'react'
import './App.css'

function Counter() {
  const [count, setCount] = useState(0)
  const [stepSize, setStepSize] = useState(1)

  const increment = () => {
    setCount((currentCount) => currentCount + stepSize)
  }

  const decrement = () => {
    setCount((currentCount) => currentCount - stepSize)
  }

  const reset = () => {
    setCount(0)
    setStepSize(1)
  }

  const handleStepChange = (event) => {
    const nextStep = Number.parseInt(event.target.value, 10)
    setStepSize(Number.isNaN(nextStep) || nextStep < 1 ? 1 : nextStep)
  }

  return (
    <main className="counter-page">
      <section className="counter-card">
        <h1>Counter App</h1>
        <hr />

        <h2>Count: {count}</h2>

        <label className="step-row" htmlFor="step-size">
          <span>Step Size:</span>
          <input
            id="step-size"
            type="number"
            min="1"
            step="1"
            value={stepSize}
            onChange={handleStepChange}
          />
        </label>

        <div className="button-row">
          <button type="button" onClick={decrement}>
            Decrement
          </button>
          <button type="button" onClick={increment}>
            Increment
          </button>
          <button type="button" onClick={reset}>
            Reset
          </button>
        </div>
      </section>
    </main>
  )
}

export default Counter