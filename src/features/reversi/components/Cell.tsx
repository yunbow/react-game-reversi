import React from 'react';
import { Cell as CellType } from '../types';
import styles from './Cell.module.css';

export interface CellProps {
  value: CellType;
  row: number;
  col: number;
  isValidMove: boolean;
  onClick: (row: number, col: number) => void;
}

export const Cell: React.FC<CellProps> = ({
  value,
  row,
  col,
  isValidMove,
  onClick,
}) => {
  const handleClick = () => {
    onClick(row, col);
  };

  const cellClassName = `${styles.cell} ${isValidMove ? styles.validMove : ''}`;

  return (
    <div className={cellClassName} onClick={handleClick}>
      {value !== 0 && (
        <div className={`${styles.disc} ${value === 1 ? styles.black : styles.white}`} />
      )}
    </div>
  );
};