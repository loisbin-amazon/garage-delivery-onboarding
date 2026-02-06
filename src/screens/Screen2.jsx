import React from 'react'
import CheckItem from '../components/CheckItem'
import './Screen2.css'

const Screen2 = () => {
  return (
    <>
      <div className="section">
        <h2 className="heading">In-Garage Delivery is available to your Amazon Family</h2>
        
        <div className="family-card">
          <div className="family-member">
            <div className="avatar"></div>
            <div className="member-info">
              <div className="member-name">Sara Brown</div>
              <div className="member-role">Family member</div>
            </div>
          </div>
        </div>

        <div className="benefits-section">
          <h3 className="subheading">What it means for you:</h3>
          
          <div className="check-list">
            <CheckItem text="Package protection for your Amazon Family with shared In-Garage Delivery." />
            <CheckItem text="Manage family member access to In-Garage Delivery anytime in Amazon Key Settings." />
            <CheckItem text="Receive notifications when family packages are delivered to your garage." />
          </div>
        </div>
      </div>
    </>
  )
}

export default Screen2
