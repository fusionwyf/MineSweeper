import { type Cell, DifficultySettings as Difficulty } from './types';

export const initBoard = (difficulty: keyof typeof Difficulty): Cell[][] => {
    return Array.from({ length: Difficulty[difficulty].rows }, (_, x) =>
        Array.from({ length: Difficulty[difficulty].cols }, (_, y) => ({
            x,
            y,
            isMine: false,
            isFlagged: false,
            isRevealed: false,
            adjacentMines: 0
        }))
    );
}

export const placeMines = (
    board: Cell[][],
    difficulty: keyof typeof Difficulty,
    firstClick: { X: number; Y: number }
): void => {
    const { rows, cols, mines } = Difficulty[difficulty];

    // 计算第一次点击位置及其周围的禁区
    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1], [0, 0], [0, 1],
        [1, -1], [1, 0], [1, 1]
    ];

    const safeZone = new Set<string>();
    for (const [dx, dy] of directions) {
        const nx = firstClick.X + dx;
        const ny = firstClick.Y + dy;
        if (nx >= 0 && nx < rows && ny >= 0 && ny < cols) {
            safeZone.add(`${nx},${ny}`);
        }
    }

    // 放置地雷，避开安全区
    let placedMines = 0;
    while (placedMines < mines) {
        const x: number = Math.floor(Math.random() * rows);
        const y: number = Math.floor(Math.random() * cols);
        if (!board[x][y].isMine && !safeZone.has(`${x},${y}`)) {
            board[x][y].isMine = true;
            placedMines++;
        }
    }
    calculateAdjacentMines(board);
}
const calculateAdjacentMines = (board: Cell[][]): void => {
    const rows = board.length;
    const cols = board[0].length;
    const Directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1], [1, 0], [1, 1]
    ];
    for (let x = 0; x < rows; x++) {
        for (let y = 0; y < cols; y++) {
            if (!board[x][y].isMine) {
                let count = 0;
                for (const [dx, dy] of Directions) {
                    const newX = x + dx;
                    const newY = y + dy;
                    if (newX >= 0 && newX < rows && newY >= 0 && newY < cols) {
                        if (board[newX][newY].isMine) {
                            count++;
                        }
                    }
                }
                board[x][y].adjacentMines = count;
            }
        }
    }
}
export const revealCell = (board: Cell[][], x: number, y: number): boolean => {
    if (board[x][y].isRevealed || board[x][y].isFlagged) return false;
    if (board[x][y].isMine) {
        board[x][y].isRevealed = true;
        return true;
    }
    board[x][y].isRevealed = true;
    if (board[x][y].adjacentMines === 0) {
        const Directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1],           [0, 1],
            [1, -1], [1, 0], [1, 1]
        ];
        for (const [dx, dy] of Directions) {
            const newX = x + dx;
            const newY = y + dy;
            if (newX >= 0 && newX < board.length && newY >= 0 && newY < board[0].length) {
                revealCell(board, newX, newY);
            }
        }
    }
    return false;
}
export const toggleFlag = (board: Cell[][], x: number, y: number): void => {
    if (!board[x][y].isRevealed) {
        board[x][y].isFlagged = !board[x][y].isFlagged;
    }
}
export const checkWin = (board: Cell[][]): boolean => {
    for (const row of board) {
        for (const cell of row) {
            if (!cell.isMine && !cell.isRevealed) {
                return false;
            }
        }   
    }
    return true;
}
