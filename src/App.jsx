import { useState } from 'react'
import GamePlace from './components/gamePlace'
import GameHistory from './components/gameHistory'

function App() {

  return (
    <div className='w-[80%] mx-auto pt-20 grid gap-4'>
      <GamePlace/>
      <GameHistory />
    </div>
  )
}

export default App
