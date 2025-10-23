import React from 'react';
import { Text } from '../../components/Text';
import { Board } from './components/Board';
import { GameInfo } from './components/GameInfo';
import { Controls } from './components/Controls';
import { GameOverModal } from './components/GameOverModal';
import { useReversiGame } from './useReversiGame';
import styles from './ReversiGame.module.css';

export const ReversiGame: React.FC = () => {
  const {
    gameState,
    validMoves,
    score,
    winner,
    canPass,
    handleCellClick,
    handlePass,
    handleReset,
  } = useReversiGame();

  return (
    <div className={styles.container}>
      <Text variant="title">リバーシゲーム</Text>

      <GameInfo
        score={score}
        currentPlayer={gameState.currentPlayer}
      />

      <Board
        board={gameState.board}
        validMoves={validMoves}
        onCellClick={handleCellClick}
      />

      <Controls
        onReset={handleReset}
        onPass={handlePass}
        canPass={canPass}
      />

      <GameOverModal
        isVisible={gameState.isGameOver}
        winner={winner}
        blackScore={score.black}
        whiteScore={score.white}
        onNewGame={handleReset}
      />
    </div>
  );
};