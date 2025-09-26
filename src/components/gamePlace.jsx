import { useState, useRef } from "react";
import Dice from "./dice";


function GamePlace() {
    const [playerTurn, setPlayerTurn] = useState(1);
    const [scores, setScores] = useState(0)
    const [curentScore, setcurentScore] = useState(0)

    const dice1El = useRef();
    const dice2El = useRef();
    function rollDice() {
        function throwDice() {
            const range = 6;
            const maxValid = Math.floor(0xFFFFFFFF / range) * range;
            const u32 = new Uint32Array(1);
            let val;
            do {
                crypto.getRandomValues(u32);
                val = u32[0];
            } while (val >= maxValid);
            return 1 + (val % range);
        }
        var diceNum = throwDice();
        for (var i = 1; i <= 6; i++) {
            dice1El.current.classList.remove('show-' + i);
            if (diceNum === i) {

                // *______ when the dice number is duplicate give it animation ______*
                if (curentScore === diceNum) {
                    const index = i;
                    dice1El.current.classList.add('show-rotate');
                    setTimeout(() => {
                        dice1El.current.classList.remove('show-rotate');
                        dice1El.current.classList.add('show-' + index);
                    }, 500)
                } else {
                    const tranNum = (i + 9) % 6;
                    dice1El.current.classList.add('show-' + i);
                }

                setTimeout(() => {
                    setcurentScore(diceNum);
                    setScores(prev => prev + diceNum)
                }, 1000);
            }
        }
        const diceAudio = new Audio('./dice-audio.mp3');
        diceAudio.play();
    }


    function playerTurnFn() {
        rollDice();
        // setTimeout(() => {
        //     rollDice();
        // }, 2000);
        // setTimeout(() => {
        //     rollDice();
        // }, 4000);
    }

    return (
        <section id='gamePlace'
            className='flex overflow-hidden rounded-xl shadow-2xl relative'>
            <div className={`player ${playerTurn === 1 ? 'bg-itemBgActive' : ''}`}>
                <h3>player 1</h3>
                <h1 className='score'>{curentScore}</h1>
                <div className="dice-con">
                    <Dice ref={dice1El} />
                </div>
                <div className={`score-box ${playerTurn === 1 ? 'bg-primary' : ''}`}>
                    <h4 className='current'>current</h4>
                    <p className='sumNumber'>{scores}</p>
                </div>
            </div>

            <div className={`player ${playerTurn === 2 ? 'bg-itemBgActive' : ''}`}>
                <h3>player 2</h3>
                <h1 className='score'>0</h1>
                <div className="dice-con">
                    <Dice ref={dice2El} />
                </div>
                <div className={`score-box ${playerTurn === 2 ? 'bg-primary' : ''}`}>
                    <h4 className='current'>current</h4>
                    <p className='sumNumber'>0</p>
                </div>
            </div>

            <div id="btns"
                className="absolute grid justify-items-center left-[50%] translate-x-[-50%] h-full w-full">
                <button className="btn top-[5%]">🔁 NEW GAME</button>
                <button className="btn bottom-[25%]"
                    onClick={playerTurnFn}
                >🎲 ROLL DICE</button>
                <button className="btn bottom-[15%]">📥 HOLD</button>
            </div>
        </section>
    )
}
export default GamePlace;