import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {Login ,Register } from '../components/login'
import Todo from '../components/todo'

function App() {
  const [todo, setTodo] = useState([]);
  const [userDetils,setUserDetils] = useState({})

  return (
    <>
    <div>
      <Login/>
      <Register/>
    </div>

    <div>
      <Todo/>
    </div>
    
    </>
  )
}

export default App
