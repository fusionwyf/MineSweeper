import * as React from 'react';
import type { Difficulty } from '../types';
import './GameHeader.css';

interface GameHeaderProps {
    minesLeft: number;
    timeElapsed: number;
    flagged: number;
    onRestart: () => void;
    gameStatus: 'playing' | 'won' | 'lost';
    difficulty: Difficulty;
    onDifficultyChange: (difficulty: Difficulty) => void;
}

const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];

const difficultyLabels: Record<Difficulty, string> = {
    Easy: '简单',
    Medium: '中等',
    Hard: '困难'
};

const GameHeader: React.FC<GameHeaderProps> = ({
    minesLeft,
    timeElapsed,
    flagged,
    onRestart,
    gameStatus,
    difficulty,
    onDifficultyChange
}) => {
    const getStatusEmoji = () => {
        if (gameStatus === 'won') return '🎉';
        if (gameStatus === 'lost') return '💥';
        return '😊';
    };

    return (
        <div className="game-header">
            <div className="header-stat">
                <span className="stat-icon">💣</span>
                <span className="stat-value">{minesLeft}</span>
            </div>
            <div className="header-stat">
                <span className="stat-icon">🚩</span>
                <span className="stat-value">{flagged}</span>
            </div>
            <div className="header-center">
                <select
                    className="difficulty-select"
                    value={difficulty}
                    onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
                    disabled={gameStatus !== 'playing'}
                >
                    {difficulties.map(d => (
                        <option key={d} value={d}>{difficultyLabels[d]}</option>
                    ))}
                </select>
                <button className="restart-button" onClick={onRestart}>
                    {getStatusEmoji()} 重新开始
                </button>
            </div>
            <div className="header-stat">
                <span className="stat-icon">⏱️</span>
                <span className="stat-value">{timeElapsed}s</span>
            </div>
        </div>
    );
};

export default GameHeader;