import {useEffect, useState} from 'react'
import './App.css'
import {Square} from "./components/Square.tsx";
import {Board} from "./components/Board.tsx";

export type Square = 'X' | 'O' | null

function App() {
    const [history, setHistory] = useState<Square[][]>([Array(9).fill(null)])
    const [currentMove, setCurrentMove] = useState(0)
    const [sort, setSort] = useState(false)
    const [gameOver, setGameOver] = useState(false)

    useEffect(() => {
        setGameOver(currentMove === 9)
    }, [currentMove])

    const xIsNext = currentMove % 2 === 0

    const currentSquares = history[currentMove];

    function handlePlay(nextSquares: Square[]) {
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory)
        setCurrentMove(nextHistory.length - 1)
    }

    function jumpTo(moveN: number) {
        setCurrentMove(moveN)
    }

    const moves = history.map((_squares, moveN) => {
        let description: string
        if (moveN > 0) {
            description = `Go to move #${moveN}`
        } else {
            description = 'Go to game start'
        }
        return (
            <li key={moveN}>
                {
                    currentMove === moveN
                        ? <span>{`You are at move #${moveN}`}</span>
                        : <button onClick={() => jumpTo(moveN)}>{description}</button>
                }
            </li>
        )
    })

    const movesList = sort ? moves.reverse() : moves

    return (
        <div>
            <h1>Tic-Tac-Toe</h1>
            <div className="game">
                <div className="gameBoard">
                    <Board squares={currentSquares} xIsNext={xIsNext} onPlay={handlePlay} gameOver={gameOver}/>
                </div>
                <div className='gameMoves'>
                    <button onClick={() => setSort(!sort)}>
                        Sort
                    </button>
                    <ol>
                        {movesList}
                    </ol>
                </div>
            </div>
        </div>)
}

export default App
