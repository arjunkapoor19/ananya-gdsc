'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import BackButton from './BackButton'

interface DinosaurGameProps {
  onBack: () => void
}

interface Obstacle {
  x: number
  id: number
}

export default function DinosaurGame({ onBack }: DinosaurGameProps) {
  const [gameState, setGameState] = useState<'waiting' | 'playing' | 'gameOver'>('waiting')
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [dinoY, setDinoY] = useState(0)
  const [obstacles, setObstacles] = useState<Obstacle[]>([])
  
  const animationRef = useRef<number>(0)
  const dinoVelocity = useRef(0)
  const isOnGround = useRef(true)   // ✅ new ref for ground detection
  const nextObstacleId = useRef(0)
  const obstacleTimer = useRef(0)

  const JUMP_FORCE = 15
  const GRAVITY = 0.8
  const GROUND_Y = 0
  const GAME_SPEED = 5

  const jump = useCallback(() => {
    if (gameState === 'waiting') {
      setGameState('playing')
    }

    if (isOnGround.current) {   // ✅ rely on ref, not dinoY state
      dinoVelocity.current = JUMP_FORCE
      isOnGround.current = false
    }
  }, [gameState])

  const resetGame = useCallback(() => {
    setGameState('waiting')
    setScore(0)
    setDinoY(GROUND_Y)
    setObstacles([])
    dinoVelocity.current = 0
    isOnGround.current = true   // ✅ reset ground state
    nextObstacleId.current = 0
    obstacleTimer.current = 0
  }, [])

  const checkCollision = useCallback((dinoY: number, obstacles: Obstacle[]) => {
    const dinoLeft = 60
    const dinoRight = 100
    const dinoBottom = dinoY
    const dinoTop = dinoY + 50

    for (const obstacle of obstacles) {
      const obstacleLeft = obstacle.x
      const obstacleRight = obstacle.x + 30
      const obstacleBottom = 0
      const obstacleTop = 50

      if (
        dinoRight > obstacleLeft &&
        dinoLeft < obstacleRight &&
        dinoTop > obstacleBottom &&
        dinoBottom < obstacleTop
      ) {
        return true
      }
    }
    return false
  }, [])

  const gameLoop = useCallback(() => {
    if (gameState !== 'playing') return

    // Update dinosaur physics
    if (!isOnGround.current || dinoVelocity.current > 0) {
      dinoVelocity.current -= GRAVITY
      setDinoY(prevY => {
        const newY = prevY + dinoVelocity.current
        if (newY <= GROUND_Y) {
          dinoVelocity.current = 0
          isOnGround.current = true   // ✅ mark as grounded
          return GROUND_Y
        }
        return newY
      })
    }

    // Update obstacles
    setObstacles(prevObstacles => {
      const newObstacles = prevObstacles
        .map(obstacle => ({ ...obstacle, x: obstacle.x - GAME_SPEED }))
        .filter(obstacle => obstacle.x > -50)

      // Add new obstacles
      obstacleTimer.current++
      if (obstacleTimer.current > 100 + Math.random() * 50) {
        newObstacles.push({
          x: 800,
          id: nextObstacleId.current++
        })
        obstacleTimer.current = 0
      }

      return newObstacles
    })

    // Check collision
    setObstacles(currentObstacles => {
      if (checkCollision(dinoY, currentObstacles)) {
        setGameState('gameOver')
        setHighScore(prev => Math.max(prev, score))
      }
      return currentObstacles
    })

    // Update score
    setScore(prevScore => prevScore + 1)

    // Continue animation loop
    animationRef.current = requestAnimationFrame(gameLoop)
  }, [gameState, dinoY, score, checkCollision])

  // Start/stop game loop
  useEffect(() => {
    if (gameState === 'playing') {
      animationRef.current = requestAnimationFrame(gameLoop)
    } else if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [gameState, gameLoop])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault()
        if (gameState === 'gameOver') {
          resetGame()
        } else {
          jump()
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [jump, resetGame, gameState])

  const handleCanvasClick = () => {
    if (gameState === 'gameOver') {
      resetGame()
    } else {
      jump()
    }
  }

  return (
    <div className="dinosaur-container">
      <BackButton onClick={onBack} />
      
      <div className="dinosaur-content">
        <div className="game-header">
          <h1>🦕 Dino Run</h1>
          <div className="scores">
            <span>Score: {Math.floor(score / 10)}</span>
            <span>High: {Math.floor(highScore / 10)}</span>
          </div>
        </div>

        <div className="game-canvas" onClick={handleCanvasClick}>
          {/* Dinosaur */}
          <div 
            className={`dinosaur ${gameState === 'playing' ? 'running' : ''}`}
            style={{
              bottom: `${dinoY}px`,
              left: '60px'
            }}
          >
            🦕
          </div>

          {/* Obstacles (Cacti) */}
          {obstacles.map(obstacle => (
            <div
              key={obstacle.id}
              className="obstacle"
              style={{
                left: `${obstacle.x}px`,
                bottom: '0px'
              }}
            >
              🌵
            </div>
          ))}

          {/* Ground line */}
          <div className="ground-line"></div>

          {/* Moving ground pattern */}
          <div className="ground"></div>

          {/* Clouds */}
          <div className="cloud cloud-1">☁️</div>
          <div className="cloud cloud-2">☁️</div>
          <div className="cloud cloud-3">☁️</div>
        </div>

        <div className="game-instructions">
          {gameState === 'waiting' && (
            <p>🎮 Press SPACE or click to start jumping!</p>
          )}
          {gameState === 'playing' && (
            <p>🌵 Jump over the cacti to survive!</p>
          )}
          {gameState === 'gameOver' && (
            <div className="game-over">
              <p className="game-over-text">💥 Game Over!</p>
              <p>Final Score: {Math.floor(score / 10)}</p>
              <p>Press SPACE or click to play again</p>
              <button className="restart-button" onClick={resetGame}>
                🔄 Play Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
