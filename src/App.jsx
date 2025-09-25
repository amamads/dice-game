import { useState } from 'react'
import GamePlace from './components/gamePlace'
function App() {
  return (
    <div className='w-[80%] mx-auto pt-20 overflow-hidden'>

      {/* <section id='gamePlace' 
      className='flex'> 
        <div className="player">
          <h3>player 1</h3>
          <h1 className='score'>0</h1>
          <div className="dice">
            <img src='./dice-3.png' alt='dice' />
          </div>
          <div className="scoreBox">
            <h4 className='current'>current</h4>
            <p className='sumNumber'>0</p>
          </div>
        </div>

        <div className="player bg-itemBgActive">
          <h3>player 2</h3>
          <h1 className='score'>0</h1>
          <div className="dice">
            <img src='./dice-3.png' alt='dice' />
          </div>
          <div className="scoreBox bg-primary">
            <h4 className='current'>current</h4>
            <p className='sumNumber'>0</p>
          </div>
        </div>
      </section> */}

        <GamePlace/>
      <section id='gameHistory'>
        {/* <h3>ya3231</h3> */}
      </section>
    </div>
  )
}

export default App
