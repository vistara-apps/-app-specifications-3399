import React, { useState, useEffect } from 'react';
import { Swords, Users, Bot, Crown } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

type Player = 'X' | 'O' | null;
type GameMode = 'menu' | 'pvp' | 'ai' | 'friend';
type GameStatus = 'playing' | 'won' | 'draw';

export const GameBoard: React.FC = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [winner, setWinner] = useState<Player>(null);
  const [gameMode, setGameMode] = useState<GameMode>('menu');
  const [isMatchmaking, setIsMatchmaking] = useState(false);
  const { createSession } = usePaymentContext();

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  const checkWinner = (board: Player[]): Player => {
    for (const combo of winningCombinations) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || gameStatus !== 'playing') return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      setGameStatus('won');
    } else if (newBoard.every(cell => cell !== null)) {
      setGameStatus('draw');
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setGameStatus('playing');
    setWinner(null);
  };

  const startPvPMatch = async () => {
    try {
      setIsMatchmaking(true);
      await createSession(); // Payment for match entry
      setGameMode('pvp');
      resetGame();
    } catch (error) {
      console.error('Failed to start PvP match:', error);
    } finally {
      setIsMatchmaking(false);
    }
  };

  const startAIMatch = () => {
    setGameMode('ai');
    resetGame();
  };

  const startFriendMatch = () => {
    setGameMode('friend');
    resetGame();
  };

  const backToMenu = () => {
    setGameMode('menu');
    resetGame();
  };

  // AI move logic for AI mode
  useEffect(() => {
    if (gameMode === 'ai' && currentPlayer === 'O' && gameStatus === 'playing') {
      const timer = setTimeout(() => {
        const availableCells = board.map((cell, index) => cell === null ? index : null).filter(val => val !== null);
        if (availableCells.length > 0) {
          const randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];
          handleCellClick(randomIndex as number);
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, gameMode, board, gameStatus]);

  if (gameMode === 'menu') {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Choose Game Mode</h2>
          <p className="text-textMuted">Select how you want to play</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={startPvPMatch}
            disabled={isMatchmaking}
            className="w-full card card-hover p-4 flex items-center space-x-4 transition-colors hover:bg-surfaceHover"
          >
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Swords className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold">Quick Match</h3>
              <p className="text-sm text-textMuted">Find opponent • Entry: 0.001 tokens</p>
            </div>
            {isMatchmaking && <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full" />}
          </button>

          <button
            onClick={startFriendMatch}
            className="w-full card card-hover p-4 flex items-center space-x-4 transition-colors hover:bg-surfaceHover"
          >
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold">Challenge Friend</h3>
              <p className="text-sm text-textMuted">Invite from social graph • Free</p>
            </div>
          </button>

          <button
            onClick={startAIMatch}
            className="w-full card card-hover p-4 flex items-center space-x-4 transition-colors hover:bg-surfaceHover"
          >
            <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-warning" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold">Practice vs AI</h3>
              <p className="text-sm text-textMuted">Sharpen your skills • No rewards</p>
            </div>
          </button>
        </div>

        <div className="card p-4">
          <h3 className="font-semibold mb-3 flex items-center">
            <Crown className="w-4 h-4 text-nftLegendary mr-2" />
            Quick Stats
          </h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-success">12</div>
              <div className="text-xs text-textMuted">Wins</div>
            </div>
            <div>
              <div className="text-lg font-bold text-error">3</div>
              <div className="text-xs text-textMuted">Losses</div>
            </div>
            <div>
              <div className="text-lg font-bold text-primary">1,247</div>
              <div className="text-xs text-textMuted">ELO</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={backToMenu}
          className="btn-ghost text-sm px-3 py-2"
        >
          ← Back
        </button>
        <div className="text-center">
          <div className="text-sm text-textMuted">
            {gameMode === 'pvp' && 'Quick Match'}
            {gameMode === 'ai' && 'vs AI'}
            {gameMode === 'friend' && 'vs Friend'}
          </div>
          {gameStatus === 'playing' && (
            <div className="text-sm font-semibold">
              Current Player: <span className="text-primary">{currentPlayer}</span>
            </div>
          )}
          {gameStatus === 'won' && (
            <div className="text-sm font-semibold text-success">
              {winner} Wins! 🎉
            </div>
          )}
          {gameStatus === 'draw' && (
            <div className="text-sm font-semibold text-warning">
              It's a Draw!
            </div>
          )}
        </div>
        <div className="w-16" />
      </div>

      <div className="card p-6">
        <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              className="aspect-square bg-surface hover:bg-surfaceHover border border-border rounded-lg flex items-center justify-center text-2xl font-bold transition-all duration-200 hover:scale-105"
              disabled={cell !== null || gameStatus !== 'playing'}
            >
              {cell && (
                <span className={`animate-bounce-in ${
                  cell === 'X' ? 'text-primary' : 'text-accent'
                }`}>
                  {cell}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {gameStatus !== 'playing' && (
        <div className="text-center space-y-4">
          <div className="card p-4">
            {gameStatus === 'won' && (
              <div>
                <h3 className="font-bold text-lg mb-2">Victory!</h3>
                <p className="text-sm text-textMuted mb-3">
                  {gameMode === 'pvp' ? '+0.005 tokens earned' : 'Great job!'}
                </p>
              </div>
            )}
            {gameStatus === 'draw' && (
              <div>
                <h3 className="font-bold text-lg mb-2">Draw!</h3>
                <p className="text-sm text-textMuted mb-3">Well played by both sides</p>
              </div>
            )}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={resetGame}
              className="flex-1 btn-primary"
            >
              Play Again
            </button>
            <button
              onClick={backToMenu}
              className="flex-1 btn-secondary"
            >
              Main Menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
};