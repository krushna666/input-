import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [input,setInpute]=useState()

  
  return (
    <>
      <div class='header'>
        
        <input class="input" type='text' value={input} placeholder='Enter the number' onChange={(Event)=>setInpute(Event.target.value)} />
        <h1 class="input1">{input}</h1>
        <button onClick={()=>setInpute('') }> remove</button>
    </div>
    </>
  )
}

export default App
