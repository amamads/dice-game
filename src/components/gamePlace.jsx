function GamePlace() {
    return (
        // <h1>yahohoho</h1>
        <section id='gamePlace'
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
        </section>
    )
}
export default GamePlace;