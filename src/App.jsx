import { useState,useEffect } from 'react'
import GamePlace from './components/gamePlace'
import GameHistory from './components/gameHistory'

function Child1({text,setText}){
  return(
    <p>{text}</p>
  )
}
function Child1({text}){
  return(
    <p>{text}</p>
  )
}

function App() {

  const [p1Scores, setP1Scores] = useState([0, 0, 0])
  const [p2Scores, setP2Scores] = useState([0, 0, 0])

  // useEffect(()=>{
  //   console.log(p1Scores);
  //   console.log(p2Scores);
  // },[p1Scores,p2Scores])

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
      <p>{p1Scores}</p>
    </div>
  )
}

export default App