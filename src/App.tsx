import { useState, useEffect } from 'react'
import { type GameState, type Difficulty, GameStatus, DifficultySettings } from "./types";
import { initBoard, placeMines, revealCell, checkWin } from "./gameLogic";
import Board from "./components/Board";
import GameHeader from './components/GameHeader';
import GameOverlay from './components/GameOverlay';
import "./App.css";

function App() {
  const [gameState, setGameState] = useState<GameState>({
    board: initBoard("Easy"),
    status: GameStatus.Playing,
    minesCount: DifficultySettings["Easy"].mines,
    flaggedCount: 0,
    timeElapsed: 0,
    difficulty: "Easy"
  });
  const [firstClick, setFirstClick] = useState(true);

  // Timer effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (gameState.status === GameStatus.Playing && !firstClick) {
      interval = setInterval(() => {
        setGameState(prev => ({ ...prev, timeElapsed: prev.timeElapsed + 1 }));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gameState.status, firstClick]);

  const handleCellClick = (x: number, y: number) => {
    if (gameState.status !== GameStatus.Playing) return;
    const newBoard = [...gameState.board];
    if (firstClick) {
      placeMines(newBoard, gameState.difficulty, {X: x, Y: y});
      setFirstClick(false);
    }
    const hitMine = revealCell(newBoard, x, y);
    if (hitMine) {
      setGameState(prev => ({ ...prev, board: newBoard, status: GameStatus.Lost }));
      return;
    } else {
      const won = checkWin(newBoard);
      setGameState(prev => ({ ...prev, board: newBoard, status: won ? GameStatus.Won : prev.status }));
    };
  }

  const handleCellRightClick = (e: React.MouseEvent<HTMLButtonElement>, x: number, y: number) => {
    e.preventDefault();
    if (gameState.status !== GameStatus.Playing) return;
    const newBoard = [...gameState.board];
    const cell = newBoard[x][y];
    if (cell.isRevealed) return;
    cell.isFlagged = !cell.isFlagged;
    const flaggedCount = cell.isFlagged ? gameState.flaggedCount + 1 : gameState.flaggedCount - 1;
    setGameState(prev => ({ ...prev, board: newBoard, flaggedCount }));
  }

  const handleDifficultyChange = (difficulty: Difficulty) => {
    setGameState({
      board: initBoard(difficulty),
      status: GameStatus.Playing,
      minesCount: DifficultySettings[difficulty].mines,
      flaggedCount: 0,
      timeElapsed: 0,
      difficulty
    });
    setFirstClick(true);
  }

  const handleReset = () => {
    handleDifficultyChange(gameState.difficulty);
  }

  return (
    <div className="app-container">
      <h1 className="title">Mine Sweeper</h1>
      <GameHeader
        minesLeft={gameState.minesCount - gameState.flaggedCount}
        flagged={gameState.flaggedCount}
        timeElapsed={gameState.timeElapsed}
        onRestart={handleReset}
        gameStatus={gameState.status === GameStatus.Won ? 'won' : gameState.status === GameStatus.Lost ? 'lost' : 'playing'}
        difficulty={gameState.difficulty}
        onDifficultyChange={handleDifficultyChange}
      />
      <Board board={gameState.board} onCellClick={handleCellClick} onCellRightClick={handleCellRightClick} />
      {gameState.status !== GameStatus.Playing && !firstClick && (
        <GameOverlay
          status={gameState.status}
          timeElapsed={gameState.timeElapsed}
          onRestart={handleReset}
        />
      )}
    </div>
  )
}
export default App