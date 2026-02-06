import React from 'react'
import CheckItem from '../components/CheckItem'
import './Screen3.css'

const Screen3 = () => {
  return (
    <>
      <div className="section">
        <h2 className="heading">Security is our priority</h2>
      </div>

      <div className="image-gallery">
        <div className="gallery-image">
          <div className="placeholder-image garage"></div>
        </div>
        <div className="gallery-image">
          <div className="placeholder-image phone"></div>
        </div>
      </div>

      <div className="benefits-section">
        <h3 className="subheading">How we keep in-garage deliveries safe:</h3>
        
        <div className="check-list">
          <CheckItem text="Drivers scan your package for one-time garage access." />
          <CheckItem text="They're instructed to go no more than 5 feet inside." />
          <CheckItem 
            text="            Get real-time SMS notifications at every step of the delivery." 
            badge="NEW" 
          />
          <CheckItem text="Watch deliveries with an optional camera." />
        </div>
      </div>
    </>
  )
}

export default Screen3
