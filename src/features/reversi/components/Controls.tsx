import React from 'react';
import { Button } from '../../../components/Button';
import styles from './Controls.module.css';

export interface ControlsProps {
  onReset: () => void;
  onPass: () => void;
  canPass: boolean;
}

export const Controls: React.FC<ControlsProps> = ({
  onReset,
  onPass,
  canPass,
}) => {
  return (
    <div className={styles.controls}>
      <Button onClick={onReset} variant="primary">
        ゲームをリセット
      </Button>
      <Button
        onClick={onPass}
        variant="secondary"
        disabled={!canPass}
      >
        パス
      </Button>
    </div>
  );
};