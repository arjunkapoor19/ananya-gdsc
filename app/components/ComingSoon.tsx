import BackButton from './BackButton'

interface ComingSoonProps {
  onBack: () => void
}

export default function ComingSoon({ onBack }: ComingSoonProps) {
  return (
    <div className="coming-soon-container">
      <BackButton onClick={onBack} />
      
      <div className="coming-soon-content">
        <div className="coming-soon-icon">🚧</div>
        <h1>Game 2 Coming Soon!</h1>
        <p>This exciting new game is currently under development.</p>
        <p>Check back later for more fun! 🎮</p>
      </div>
    </div>
  )
}