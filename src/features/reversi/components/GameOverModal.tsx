import React from 'react';
import { Winner } from '../types';
import { Button } from '../../../components/Button';
import { Text } from '../../../components/Text';
import styles from './GameOverModal.module.css';

export interface GameOverModalProps {
  isVisible: boolean;
  winner: Winner;
  blackScore: number;
  whiteScore: number;
  onNewGame: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  isVisible,
  winner,
  blackScore,
  whiteScore,
  onNewGame,
}) => {
  if (!isVisible) return null;

  const getWinnerMessage = (): string => {
    if (winner === 1) {
      return `黒の勝ち: ${blackScore} 対 ${whiteScore}`;
    } else if (winner === 2) {
      return `白の勝ち: ${whiteScore} 対 ${blackScore}`;
    } else {
      return `引き分け: ${blackScore} 対 ${whiteScore}`;
    }
  };

  return (
    <div className={styles.gameOver}>
      <div className={styles.message}>
        <Text variant="winner">ゲーム終了！</Text>
      </div>
      <div className={styles.winnerText}>
        <Text variant="winner">{getWinnerMessage()}</Text>
      </div>
      <Button
        onClick={onNewGame}
        variant="primary"
        className={styles.newGameButton}
      >
        新しいゲームを始める
      </Button>
    </div>
  );
};