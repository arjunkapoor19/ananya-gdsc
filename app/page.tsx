'use client'

import { useState } from 'react'
import SplashScreen from './components/SplashScreen'
import TicTacToe from './components/TicTacToe'
import DinosaurGame from './components/DinosaurGame'

export default function Home() {
  const [currentView, setCurrentView] = useState<'splash' | 'tictactoe' | 'game2'>('splash')

  const renderView = () => {
    switch (currentView) {
      case 'splash':
        return <SplashScreen onGameSelect={setCurrentView} />
      case 'tictactoe':
        return <TicTacToe onBack={() => setCurrentView('splash')} />
      case 'game2':
        return <DinosaurGame onBack={() => setCurrentView('splash')} />
      default:
        return <SplashScreen onGameSelect={setCurrentView} />
    }
  }

  return (
    <div className="app">
      {renderView()}
    </div>
  )
}