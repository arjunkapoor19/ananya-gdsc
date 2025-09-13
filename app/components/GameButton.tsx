interface GameButtonProps {
  title: string
  emoji: string
  description: string
  color: string
  onClick: () => void
}

export default function GameButton({ title, emoji, description, onClick }: GameButtonProps) {
  return (
    <button 
      className="game-button"
      onClick={onClick}
    >
      <div className="game-button-content">
        <div className="game-emoji">{emoji}</div>
        <h3 className="game-title">{title}</h3>
        <p className="game-description">{description}</p>
      </div>
    </button>
  )
}