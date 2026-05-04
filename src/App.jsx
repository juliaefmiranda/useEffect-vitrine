import { useState } from 'react'
import './App.css'
import Vitrine from './components/Vitrine'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Vitrine/>
    </>
  )
}

export default App
