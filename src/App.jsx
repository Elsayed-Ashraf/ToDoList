// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import { useEffect } from "react";


import Todolist from './todolist'

function App() {
  // const [count, setCount] = useState(0)
//  useEffect(() => {
//     const updatedlists = JSON.parse(localStorage.lists);
//     setlists([updatedlists]);
//   }, []);
  return (
    <div>

      <Todolist/>
    </div>
  )
}

export default App
