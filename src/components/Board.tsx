import {calculateWin} from "../utils/CalculateWin.tsx";
import type {Square as SquareType} from "../App.tsx";
import {Square} from "./Square.tsx";


export function Board({squares, xIsNext, onPlay, gameOver}: {
    squares: SquareType[],
    xIsNext: boolean,
    onPlay: (newSquares: SquareType[]) => void,
    gameOver: boolean,
}) {

    function onSquareClick(i: number) {
        if (squares[i] || calculateWin(squares)) {
            return
        }
        const newSquares = squares.slice()
        let value: SquareType
        if (xIsNext) {
            value = 'X'
        } else {
            value = 'O'
        }
        newSquares[i] = value
        onPlay(newSquares)
    }

    const winner = calculateWin(squares)?.winner
    const winLine = calculateWin(squares)?.winLine
    // const noMoreMoves = !squares.some((square)=> square === null)

    let status = ''


    if (winner) {
        status = 'Winner: ' + winner
    } else if (gameOver) {
        status = 'Draw'
    } else {
        const player = xIsNext ? 'X' : 'O';
        status = "Next player: " + player
    }

    const rows = []
    for (let i = 0; i < 3; i++) {
        const row = []
        for (let j = 1; j <= 3; j++) {
            const squareNumber = i * 3 + j;
            row.push(
                <Square
                    key={squareNumber}
                    value={squares[squareNumber]}
                    handleClick={() => onSquareClick(squareNumber)}
                    highlight={!!winLine && winLine.includes(squareNumber)}
                />
            )
        }
        rows.push(
            <div key={i} className='row'>{row}</div>
        )
    }

    return (
        <div>
            <p>{status}</p>
            <div>{rows}</div>
        </div>
    )
}
