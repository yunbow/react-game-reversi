import React from 'react';
import { Board as BoardType, Position } from '../types';
import { Cell } from './Cell';
import styles from './Board.module.css';

export interface BoardProps {
  board: BoardType;
  validMoves: Position[];
  onCellClick: (row: number, col: number) => void;
}

export const Board: React.FC<BoardProps> = ({
  board,
  validMoves,
  onCellClick,
}) => {
  const isValidMove = (row: number, col: number): boolean => {
    return validMoves.some(move => move.row === row && move.col === col);
  };

  return (
    <div className={styles.board}>
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell
            key={`${rowIndex}-${colIndex}`}
            value={cell}
            row={rowIndex}
            col={colIndex}
            isValidMove={isValidMove(rowIndex, colIndex)}
            onClick={onCellClick}
          />
        ))
      )}
    </div>
  );
};