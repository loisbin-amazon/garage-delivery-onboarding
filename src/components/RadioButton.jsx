import React from 'react'
import './RadioButton.css'

const RadioButton = ({ selected, label, badge }) => {
  return (
    <div className="radio-button">
      <div className={`radio-circle ${selected ? 'selected' : ''}`}>
        {selected && <div className="radio-inner"></div>}
      </div>
      <div className="radio-label">
        <span>{label}</span>
        {badge && <span className="radio-badge">{badge}</span>}
      </div>
    </div>
  )
}

export default RadioButton
