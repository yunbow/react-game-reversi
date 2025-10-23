import { useState, useCallback } from 'react';
import { GameState, Player, Score, Winner } from './types';
import {
  createInitialBoard,
  getValidMoves,
  placePiece,
  calculateScore,
  getWinner,
  isGameOver,
} from './reversiLogic';

export const useReversiGame = () => {
  const [gameState, setGameState] = useState<GameState>(() => ({
    board: createInitialBoard(),
    currentPlayer: 1,
    moves: 0,
    isGameOver: false,
  }));

  const validMoves = getValidMoves(gameState.board, gameState.currentPlayer);
  const score: Score = calculateScore(gameState.board);

  const handleCellClick = useCallback((row: number, col: number) => {
    if (gameState.isGameOver) return;

    const newBoard = placePiece(gameState.board, row, col, gameState.currentPlayer);
    if (newBoard === gameState.board) return; // 無効な手

    setGameState(prevState => {
      const nextPlayer: Player = prevState.currentPlayer === 1 ? 2 : 1;
      const moves = prevState.moves + 1;

      // 次のプレイヤーの有効手をチェック
      const nextValidMoves = getValidMoves(newBoard, nextPlayer);

      let finalPlayer = nextPlayer;
      let finalBoard = newBoard;

      // 次のプレイヤーが打てない場合、現在のプレイヤーが続行
      if (nextValidMoves.length === 0) {
        const currentPlayerNextMoves = getValidMoves(newBoard, prevState.currentPlayer);
        if (currentPlayerNextMoves.length > 0) {
          finalPlayer = prevState.currentPlayer;
          // パスのアラート
          setTimeout(() => {
            alert(nextPlayer === 1 ? '黒はパスします。白の番です。' : '白はパスします。黒の番です。');
          }, 100);
        }
      }

      const gameOver = isGameOver(finalBoard, finalPlayer);

      return {
        board: finalBoard,
        currentPlayer: finalPlayer,
        moves,
        isGameOver: gameOver,
      };
    });
  }, [gameState]);

  const handlePass = useCallback(() => {
    if (gameState.isGameOver) return;

    // 有効な手があるのにパスはできない
    if (validMoves.length > 0) {
      alert('有効な手があるのでパスできません');
      return;
    }

    setGameState(prevState => {
      const nextPlayer: Player = prevState.currentPlayer === 1 ? 2 : 1;
      const gameOver = isGameOver(prevState.board, nextPlayer);

      return {
        ...prevState,
        currentPlayer: nextPlayer,
        isGameOver: gameOver,
      };
    });
  }, [gameState, validMoves]);

  const handleReset = useCallback(() => {
    setGameState({
      board: createInitialBoard(),
      currentPlayer: 1,
      moves: 0,
      isGameOver: false,
    });
  }, []);

  const winner: Winner = gameState.isGameOver ? getWinner(gameState.board) : null;
  const canPass = validMoves.length === 0 && !gameState.isGameOver;

  return {
    gameState,
    validMoves,
    score,
    winner,
    canPass,
    handleCellClick,
    handlePass,
    handleReset,
  };
};