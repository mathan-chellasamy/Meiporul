import React from 'react'
import design from '../../assets/Moredesign.jpg';  
import '../../styles/Moredesigns/Moredesigns.css'; 
import Footer from '../../utils/Footer/Footer';

function Moredesign() {
  return (
    <div>
    <div className="design-image">
        <img src={design} className='design-img' alt="Design" />
    </div>

    <div className="design-content"> 
            <h3>More Designs</h3>
            <p>Whether you are building a product from scratch or refining an existing one, our design team blends creativity with strategy to help you stand out and succeed.</p>
          <ul>
            <li>UI/UX Roadmapping</li>
            <li>Style Guides & Brand Assets</li>
            <li>Handoff for Development (Figma, Zeplin)</li>
            <li>Responsive Web & Mobile Design</li>

          </ul>
          </div>
          <Footer /> 
          </div>
  ); 
}; 

export default Moredesign