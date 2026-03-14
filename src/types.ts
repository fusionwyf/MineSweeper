export interface Cell{
    x: number;
    y: number;
    isMine: boolean;
    isFlagged: boolean;
    isRevealed: boolean;
    adjacentMines: number;
}
export type GameStatus = "Playing" | "Won" | "Lost";
export const GameStatus = {
    Playing: "Playing" as GameStatus,
    Won: "Won" as GameStatus,
    Lost: "Lost" as GameStatus
};
export interface GameState {
    board: Cell[][];
    status: GameStatus;
    minesCount: number;
    flaggedCount: number;
    timeElapsed: number;
    difficulty: Difficulty;
}
export const DifficultySettings = {
    Easy: { rows: 9, cols: 9, mines: 10 },
    Medium: { rows: 16, cols: 16, mines: 40 },
    Hard: { rows: 16, cols: 30, mines: 99 }
} as const;
export type Difficulty = keyof typeof DifficultySettings;
