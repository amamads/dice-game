import { useState, useEffect } from 'react'
import GamePlace from './components/gamePlace'
import GameHistory from './components/gameHistory'

function App() {

  const [p1Scores, setP1Scores] = useState(() => {
    const storageData = JSON.parse(localStorage.getItem('p1Scores')) || [0, 0, 0];
    return storageData;
  })
  const [p2Scores, setP2Scores] = useState(() => {
    const storageData = JSON.parse(localStorage.getItem('p2Scores')) || [0, 0, 0];
    return storageData;
  })

  useEffect(() => { localStorage.setItem('p1Scores', JSON.stringify(p1Scores)) }, [p1Scores])
  useEffect(() => { localStorage.setItem('p2Scores', JSON.stringify(p2Scores)) }, [p2Scores])

  return (
    <div className='w-[80%] min-w-170  max-w-200 mx-auto pt-20 grid gap-4'>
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