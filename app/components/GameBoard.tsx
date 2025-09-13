type Cell = 'X' | 'O' | null

interface GameBoardProps {
  board: Cell[]
  onCellClick: (index: number) => void
  winningLine: number[] | null
}

export default function GameBoard({ board, onCellClick, winningLine }: GameBoardProps) {
  return (
    <div className="game-board">
      {board.map((cell, index) => (
        <button
          key={index}
          className={`game-cell ${cell || ''} ${winningLine?.includes(index) ? 'winning' : ''}`}
          onClick={() => onCellClick(index)}
          disabled={cell !== null}
        >
          <span className="cell-content">{cell}</span>
        </button>
      ))}
    </div>
  )
}