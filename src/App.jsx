import { useState, useEffect } from 'react'
import GamePlace from './components/gamePlace'
import GameHistory from './components/gameHistory'

function App() {

  const [p1Scores, setP1Scores] = useState([0, 0, 0])
  const [p2Scores, setP2Scores] = useState([0, 0, 0])
  
  // window.addEventListener('beforeunload',e=>{
  //   localStorage.setItem('p1Scores',JSON.stringify(p1Scores))
  //   localStorage.setItem('p2Scores',JSON.stringify(p2Scores))
  // })
  // window.addEventListener('load',e=>{
  //   setP1Scores(JSON.parse(localStorage.getItem('p1Scores')))
  //   setP2Scores(JSON.parse(localStorage.getItem('p2Scores')))
  // })

  return (
    <div className='w-[80%] mx-auto pt-20 grid gap-4'>
      <GamePlace
        p1Scores={p1Scores}
        setP1Scores={setP1Scores}
        p2Scores={p2Scores}
        setP2Scores={setP2Scores}
      />
      <GameHistory
        p1Scores={p1Scores}
        p2Scores={p2Scores}
      />
    </div>
  )
}

export default App