import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  function decreseHandler() {
    setCount(count - 1);
  }

  function IncreseHandler() {
    setCount(count + 1);
  }

  function resetHandler() {
    setCount(0);
  }

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center bg-violet-400">

      <div className="text-4xl font-bold text-white mb-10">
        Increment and Decrement
      </div>

      <div className="bg-white flex justify-center items-center gap-12 px-8 py-6 rounded-2xl shadow-xl text-amber-500">

        <div>
          <button onClick={IncreseHandler}
            className="bg-green-500 hover:bg-green-600 text-white text-5xl font-bold w-16 h-16 rounded-xl transition">
            +
          </button>
        </div>

        <div className="font-bold text-5xl text-gray-800 min-w-16 text-center">
          {count}
        </div>

        <div>
          <button onClick={decreseHandler}
            className="bg-red-500 hover:bg-red-600 text-white text-5xl font-bold w-16 h-16 rounded-xl transition">
            -
          </button>
        </div>

      </div>

      <div className="mt-8">
        <button onClick={resetHandler}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-semibold px-10 py-3 rounded-xl shadow-lg transition">
          Reset
        </button>
      </div>

    </div>
  )
}

export default App