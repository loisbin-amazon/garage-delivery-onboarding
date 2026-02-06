import React from 'react'
import './CheckItem.css'

const CheckItem = ({ text, badge }) => {
  return (
    <div className="check-item">
      <div className="checkmark">✓</div>
      <div className="check-text-wrapper">
        <span className="check-text">{text}</span>
        {badge && <span className="badge">{badge}</span>}
      </div>
    </div>
  )
}

export default CheckItem
