import { type Cell  } from "../types";
import CellComponent from "./Cell";
import './Board.css';

interface BoardProps {
    board: Cell[][];
    onCellClick: (x: number, y: number) => void;
    onCellRightClick: (e: React.MouseEvent<HTMLButtonElement>, x: number, y: number) => void;
}
const Board = ({ board, onCellClick, onCellRightClick }: BoardProps) => {
    return (
        <div 
            className="board"
            style={{
                '--cols': board[0].length,
                '--rows': board.length
            } as React.CSSProperties}
        >
            {board.map((row, y) => row.map((cell, x) => <CellComponent key={`${x}-${y}`} cell={cell} onClick={onCellClick} onRightClick={onCellRightClick} />))}
        </div>
    );
};
export default Board;