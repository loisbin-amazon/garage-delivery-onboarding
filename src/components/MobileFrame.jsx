import React from 'react'
import './MobileFrame.css'

const MobileFrame = ({ children, onNext, onBack, currentStep = 1 }) => {
  return (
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
          onClick={onBack}
          disabled={currentStep === 1}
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
        <div className={`dot ${currentStep >= 1 ? 'active' : ''}`}></div>
        <div className={`dot ${currentStep >= 2 ? 'active' : ''}`}></div>
        <div className={`dot ${currentStep >= 3 ? 'active' : ''}`}></div>
      </div>
      <div className="content-area">{children}</div>
      <div className="bottom-sheet">
        <button className="primary-button" onClick={onNext}>
          {currentStep === 3 ? 'Done' : 'Next'}
        </button>
      </div>
      <div className="home-indicator"></div>
    </div>
  )
}

export default MobileFrame
