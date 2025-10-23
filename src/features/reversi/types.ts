export type Player = 1 | 2;

export type Cell = 0 | Player;

export type Board = Cell[][];

export type Position = {
  row: number;
  col: number;
};

export type GameState = {
  board: Board;
  currentPlayer: Player;
  moves: number;
  isGameOver: boolean;
};

export type Score = {
  black: number;
  white: number;
};

export type GameStatus = 'playing' | 'gameOver';

export type Winner = Player | 'draw' | null;