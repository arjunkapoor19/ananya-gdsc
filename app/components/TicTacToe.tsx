'use client'

import { useState } from 'react'
import GameBoard from './GameBoard'
import GameStatus from './GameStatus'
import BackButton from './BackButton'

type Player = 'X' | 'O'
type Cell = Player | null

interface TicTacToeProps {
  onBack: () => void
}

export default function TicTacToe({ onBack }: TicTacToeProps) {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X')
  const [winner, setWinner] = useState<Player | null>(null)
  const [winningLine, setWinningLine] = useState<number[] | null>(null)

  const checkWinner = (squares: Cell[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ]
    
    for (const line of lines) {
      const [a, b, c] = line
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a] as Player, line }
      }
    }
    return null
  }

  const handleCellClick = (index: number) => {
    if (board[index] || winner) return
    
    const newBoard = [...board]
    newBoard[index] = currentPlayer
    setBoard(newBoard)
    
    const result = checkWinner(newBoard)
    if (result) {
      setWinner(result.winner)
      setWinningLine(result.line)
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
    setWinningLine(null)
  }

  const isDraw = !winner && board.every(cell => cell !== null)

  return (
    <div className="tictactoe-container">
      <BackButton onClick={onBack} />
      
      <div className="game-content">
        <h1 className="game-header">Tic Tac Toe ⭕</h1>
        
        <GameStatus 
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
        />
        
        <GameBoard 
          board={board}
          onCellClick={handleCellClick}
          winningLine={winningLine}
        />
        
        <button className="reset-button" onClick={resetGame}>
          🔄 New Game
        </button>
      </div>
    </div>
  )
}