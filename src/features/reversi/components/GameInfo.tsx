import React from 'react';
import { Score, Player } from '../types';
import { Text } from '../../../components/Text';
import styles from './GameInfo.module.css';

export interface GameInfoProps {
  score: Score;
  currentPlayer: Player;
}

export const GameInfo: React.FC<GameInfoProps> = ({
  score,
  currentPlayer,
}) => {
  const turnText = currentPlayer === 1 ? '黒の番です' : '白の番です';

  return (
    <div className={styles.gameInfo}>
      <div className={styles.score}>
        <div className={styles.blackScore}>
          <Text variant="score">黒: {score.black}</Text>
        </div>
        <div className={styles.whiteScore}>
          <Text variant="score">白: {score.white}</Text>
        </div>
      </div>
      <div className={styles.turnIndicator}>
        <Text variant="turn">{turnText}</Text>
      </div>
    </div>
  );
};