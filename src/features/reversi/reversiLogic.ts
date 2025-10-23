import { Board, Player, Position, Winner, Score } from './types';

export const createInitialBoard = (): Board => {
  const board: Board = Array(8).fill(null).map(() => Array(8).fill(0));

  // 初期配置
  board[3][3] = 2; // 白
  board[3][4] = 1; // 黒
  board[4][3] = 1; // 黒
  board[4][4] = 2; // 白

  return board;
};

export const isValidMove = (board: Board, row: number, col: number, player: Player): boolean => {
  if (board[row][col] !== 0) {
    return false;
  }

  const opponent = player === 1 ? 2 : 1;
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1]
  ];

  for (const [dr, dc] of directions) {
    let r = row + dr;
    let c = col + dc;
    let foundOpponent = false;

    while (
      r >= 0 && r < 8 &&
      c >= 0 && c < 8 &&
      board[r][c] === opponent
    ) {
      foundOpponent = true;
      r += dr;
      c += dc;
    }

    if (
      foundOpponent &&
      r >= 0 && r < 8 &&
      c >= 0 && c < 8 &&
      board[r][c] === player
    ) {
      return true;
    }
  }

  return false;
};

export const getValidMoves = (board: Board, player: Player): Position[] => {
  const validMoves: Position[] = [];

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (isValidMove(board, row, col, player)) {
        validMoves.push({ row, col });
      }
    }
  }

  return validMoves;
};

export const placePiece = (board: Board, row: number, col: number, player: Player): Board => {
  if (!isValidMove(board, row, col, player)) {
    return board;
  }

  const newBoard = board.map(row => [...row]);
  newBoard[row][col] = player;

  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1]
  ];

  directions.forEach(([dr, dc]) => {
    let r = row + dr;
    let c = col + dc;
    const flippable: Position[] = [];

    while (
      r >= 0 && r < 8 &&
      c >= 0 && c < 8 &&
      newBoard[r][c] === (player === 1 ? 2 : 1)
    ) {
      flippable.push({ row: r, col: c });
      r += dr;
      c += dc;
    }

    if (
      r >= 0 && r < 8 &&
      c >= 0 && c < 8 &&
      newBoard[r][c] === player
    ) {
      flippable.forEach(({ row: fr, col: fc }) => {
        newBoard[fr][fc] = player;
      });
    }
  });

  return newBoard;
};

export const calculateScore = (board: Board): Score => {
  let black = 0;
  let white = 0;

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (board[row][col] === 1) black++;
      else if (board[row][col] === 2) white++;
    }
  }

  return { black, white };
};

export const getWinner = (board: Board): Winner => {
  const score = calculateScore(board);

  if (score.black > score.white) return 1;
  if (score.white > score.black) return 2;
  return 'draw';
};

export const isGameOver = (board: Board, currentPlayer: Player): boolean => {
  const currentPlayerMoves = getValidMoves(board, currentPlayer);
  if (currentPlayerMoves.length > 0) return false;

  const nextPlayer = currentPlayer === 1 ? 2 : 1;
  const nextPlayerMoves = getValidMoves(board, nextPlayer);

  return nextPlayerMoves.length === 0;
};