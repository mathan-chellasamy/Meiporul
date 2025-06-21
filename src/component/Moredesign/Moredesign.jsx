import React from 'react'
import design from '../../assets/Moredesigns.png'; 
import '../../styles/Moredesigns/Moredesigns.css'; 

function Moredesign() {
  return (
    <div>
    <div className="design-image">
        <img src={design} className='design-img' alt="Design" />
    </div>

    <div className="design-content"> 
            <h3>More above Designs</h3>
            <p>Whether you are building a product from scratch or refining an existing one, our design team blends creativity with strategy to help you stand out and succeed.</p>
          <ul>
            <li>UI/UX Roadmapping</li>
            <li>Style Guides & Brand Assets</li>
            <li>Handoff for Development (Figma, Zeplin)</li>
            <li>Responsive Web & Mobile Design</li>

          </ul>
          </div>
          </div>
  )
}

export default Moredesign