import { useState, useRef } from "react";
import Dice from "./dice";


function GamePlace() {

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
        // var diceNum = throwDice();
        for (var i = 1; i <= 6; i++) {
            dice1El.current.classList.remove('show-' + i);
            if (throwDice() === i) {
                dice1El.current.classList.add('show-' + i);
            }
        }
        for (var i = 1; i <= 6; i++) {
            dice2El.current.classList.remove('show-' + i);
            if (throwDice() === i) {
                dice2El.current.classList.add('show-' + i);
            }
        }
    }

    return (
        <section id='gamePlace'
            className='flex overflow-hidden rounded-xl shadow-2xl relative'>
            <div className="player">
                <h3>player 1</h3>
                <h1 className='score'>0</h1>
                <div className="dice-con">
                    <Dice ref={dice1El} />
                </div>
                <div className="scoreBox">
                    <h4 className='current'>current</h4>
                    <p className='sumNumber'>0</p>
                </div>
            </div>

            <div className="player bg-itemBgActive">
                <h3>player 2</h3>
                <h1 className='score'>0</h1>
                <div className="dice-con">
                    <Dice ref={dice2El} />
                </div>
                <div className="scoreBox bg-primary">
                    <h4 className='current'>current</h4>
                    <p className='sumNumber'>0</p>
                </div>
            </div>

            <div id="btns"
                className="absolute grid justify-items-center left-[50%] translate-x-[-50%] h-full w-full">
                <button className="btn top-[5%]">🔁 NEW GAME</button>
                <button className="btn bottom-[25%]"
                    onClick={rollDice}
                >🎲 ROLL DICE</button>
                <button className="btn bottom-[15%]">📥 HOLD</button>
            </div>
        </section>
    )
}
export default GamePlace;