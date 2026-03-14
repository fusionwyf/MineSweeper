import * as React from 'react';
import type { GameStatus } from '../types';
import './GameOverlay.css';

interface GameOverlayProps {
    status: GameStatus;
    timeElapsed: number;
    onRestart: () => void;
}

const GameOverlay: React.FC<GameOverlayProps> = ({ status, timeElapsed, onRestart }) => {
    const isWin = status === 'Won';

    return (
        <div className="game-overlay">
            <div className="overlay-content">
                <div className={`result-icon ${isWin ? 'win' : 'lose'}`}>
                    {isWin ? '🎉' : '💥'}
                </div>
                <h2 className={`result-title ${isWin ? 'win' : 'lose'}`}>
                    {isWin ? '恭喜过关！' : '游戏结束！'}
                </h2>
                <div className="result-stats">
                    <div className="stat-item">
                        <span className="stat-label">用时</span>
                        <span className="stat-value">{timeElapsed} 秒</span>
                    </div>
                </div>
                <button className="play-again-button" onClick={onRestart}>
                    再来一局
                </button>
            </div>
        </div>
    );
};

export default GameOverlay;