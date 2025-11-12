import { useState } from 'react'
import AddTodo from './components/AddTodo'
import Todos from './components/todos'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='text-2xl'>Learn about Redux toolKit</h1>
      <AddTodo />
      <Todos />
    </>
  )
}

export default App
