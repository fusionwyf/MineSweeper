import type React from 'react';
import {type Cell as CellType} from '../types';
interface CellProps {
    cell: CellType;
    onClick: (x: number, y: number) => void;
    onRightClick: (e: React.MouseEvent<HTMLButtonElement>, x: number, y: number) => void;
}
const Cell = ({cell, onClick, onRightClick}: CellProps) => {
    const getCellClass = () => {
        let classes = "cell";
        if (cell.isRevealed) { 
            classes += " revealed";
            if (cell.isMine) {
                classes += " mine";
            } else if (cell.adjacentMines > 0) {
                classes += ` number-${cell.adjacentMines}`;
            }
        } else {
            classes += " hidden";
            if (cell.isFlagged) {
                classes += " flagged";
            }
        }
        return classes;
    }
    const getCellContent = () => {
        if (!cell.isRevealed) {
            return cell.isFlagged ? "" : "";
        }
        if (cell.isMine) {
            return "";
        }
        return cell.adjacentMines > 0 ? cell.adjacentMines : "";
    }
    return (
        <button
            className={getCellClass()}
            onClick={() => onClick(cell.x, cell.y)}
            onContextMenu={(e) => onRightClick(e, cell.x, cell.y)}
            aria-label={cell.isRevealed ? (cell.isMine ? 'Mine' : `Number ${cell.adjacentMines}`) : (cell.isFlagged ? 'Flagged' : 'Unrevealed')}
        >
            {getCellContent()}
        </button>
    );
};
export default Cell;
