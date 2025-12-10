import { useState } from 'react'
import AddTodo from './components/AddTodo'
import Todos from './components/todos'
import {createPortal} from 'react-dom';
import { OtherRoot } from './OtherRoot';

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <>
      <h1 className='text-2xl'>Learn about Redux toolKit</h1>
      <AddTodo />
      <Todos />
      {createPortal(   //Rendering OtherRoot component in different div other-root ReactDOM.createPortal
        <OtherRoot />, document.getElementById('other-root')
      )}
    </>
  )
}

export default App
