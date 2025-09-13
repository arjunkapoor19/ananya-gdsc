type Player = 'X' | 'O'

interface GameStatusProps {
  currentPlayer: Player
  winner: Player | null
  isDraw: boolean
}

export default function GameStatus({ currentPlayer, winner, isDraw }: GameStatusProps) {
  const getStatusMessage = () => {
    if (winner) return `🎉 Player ${winner} Wins!`
    if (isDraw) return "🤝 It's a Draw!"
    return `Player ${currentPlayer}'s Turn`
  }

  const getStatusClass = () => {
    if (winner) return 'status-winner'
    if (isDraw) return 'status-draw'
    return `status-player-${currentPlayer.toLowerCase()}`
  }

  return (
    <div className={`game-status ${getStatusClass()}`}>
      <p>{getStatusMessage()}</p>
    </div>
  )
}