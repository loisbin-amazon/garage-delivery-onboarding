import React, { useState } from 'react'
import Screen1 from './screens/Screen1'
import Screen2 from './screens/Screen2'
import Screen3 from './screens/Screen3'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState(1)

  const handleNext = () => {
    if (currentScreen < 3) {
      setCurrentScreen(currentScreen + 1)
    }
  }

  const handleBack = () => {
    if (currentScreen > 1) {
      setCurrentScreen(currentScreen - 1)
    }
  }

  return (
    <div className="app-container">
      <div className="mobile-frame">
        <div className="status-bar">
          <div className="time">9:41</div>
          <div className="status-icons">
            <div className="signal-icon"></div>
            <div className="wifi-icon"></div>
            <div className="battery-icon"></div>
          </div>
        </div>
        <div className="header">
          <button 
            className="back-button" 
            onClick={handleBack}
            disabled={currentScreen === 1}
          >
            ←
          </button>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <span className="search-text">Search or ask a question</span>
            <span className="mic-icon">🎤</span>
            <span className="scan-icon">📷</span>
          </div>
        </div>
        <div className="nav-dots">
          <div className={`dot ${currentScreen >= 1 ? 'active' : ''}`}></div>
          <div className={`dot ${currentScreen >= 2 ? 'active' : ''}`}></div>
          <div className={`dot ${currentScreen >= 3 ? 'active' : ''}`}></div>
        </div>
        <div className="content-area">
          {currentScreen === 1 && <Screen1 />}
          {currentScreen === 2 && <Screen2 />}
          {currentScreen === 3 && <Screen3 />}
        </div>
        <div className="bottom-sheet">
          <button className="primary-button" onClick={handleNext}>
            {currentScreen === 3 ? 'Done' : 'Next'}
          </button>
        </div>
        <div className="home-indicator"></div>
      </div>
    </div>
  )
}

export default App
