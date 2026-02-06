import React from 'react'
import RadioButton from '../components/RadioButton'
import CheckItem from '../components/CheckItem'
import './Screen1.css'

const Screen1 = () => {
  return (
    <>
      <div className="section">
        <h2 className="heading">What's next</h2>
        <p className="body-text">
          Free Amazon Day In-Garage Delivery will now be preselected at checkout.
        </p>
      </div>

      <div className="section">
        <div className="delivery-card">
          <div className="card-inner">
            <RadioButton 
              selected={true} 
              label="Amazon Day In-Garage" 
              badge="FREE" 
            />
          </div>
        </div>

        <div className="benefits-section">
          <h3 className="subheading">With Amazon Day In-Garage Delivery, deliveries are...</h3>
          
          <div className="check-list">
            <CheckItem text="FREE" />
            <CheckItem text="Delivered on your chosen day of the week" />
            <CheckItem text="Carbon-friendly with combined deliveries" />
          </div>

          <p className="info-text">
            Go to Amazon Key Settings to change your default delivery preference at any time.
          </p>

          <p className="info-text">
            Select Fastest In-Garage at checkout to receive your in-garage deliveries even faster.
          </p>
        </div>
      </div>
    </>
  )
}

export default Screen1
