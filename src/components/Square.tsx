import type {Square} from "../App.tsx";

export function Square({value, handleClick, highlight}: {
    value: Square,
    handleClick: () => void,
    highlight: boolean
}) {
    return (
        <div className="square" onClick={() => handleClick()}>
            <span className={highlight ? 'square_active' : undefined}>{value}</span>
        </div>
    )
}
