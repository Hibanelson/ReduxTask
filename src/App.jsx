import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './store'
import './App.css'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div className="app">
      <h1>Redux Counter</h1>
      <p className="subtitle">A very simple increment / decrement counter using Redux.</p>

      <div className="counter-display">{count}</div>

      <div className="buttons">
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
    </div>
  )
}

export default App
