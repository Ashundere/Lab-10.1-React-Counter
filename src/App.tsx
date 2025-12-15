import { useState } from 'react'
import './App.css'
import AdvancedCounter from './components/AdvancedCounter'

function App() {
  const [count, setCount] = useState(0)
  const [savedCount, setSavedCount] = useState([])
  const [step, setStep] = useState(0)

  return (
    <>
      <AdvancedCounter
      count={count}
      setCount={setCount}
      savedCount={savedCount}
      setSavedCount={setSavedCount}
      step={step}
      setStep={setStep}/>
    </>
  )
}

export default App
