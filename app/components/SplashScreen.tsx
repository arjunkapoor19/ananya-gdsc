import GameButton from './GameButton'

interface SplashScreenProps {
  onGameSelect: (game: 'splash' | 'tictactoe' | 'game2') => void
}

export default function SplashScreen({ onGameSelect }: SplashScreenProps) {
  return (
    <div className="splash-container">
      <div className="splash-content">
        <div className="header-section">
          <h1 className="main-title">
            <span className="title-accent">Game</span>Hub
          </h1>
          <p className="subtitle">Where Fun Meets Code ✨</p>
        </div>
        
        <div className="games-grid">
          <GameButton 
            title="Tic Tac Toe"
            emoji="🎯"
            description="Classic strategy game"
            color="from-pink-400 to-purple-500"
            onClick={() => onGameSelect('tictactoe')}
          />
          <GameButton 
            title="Game 2"
            emoji="🎮"
            description="Coming soon..."
            color="from-blue-400 to-cyan-500"
            onClick={() => onGameSelect('game2')}
          />
        </div>
        
        <div className="footer-text">
          <p>Created with 💜 for [Club Name] Interview</p>
        </div>
      </div>
      
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </div>
  )
}