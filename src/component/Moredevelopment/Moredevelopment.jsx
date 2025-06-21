import React from 'react'
import development from '../../assets/Moredevelopment.png';
import '../../styles/Moredevelopment/Moredevelopment.css'; 

function Moredevelopment() {
  return (
    <div>
    <div className="development-image">
        <img src={development} className='dev-img' alt="Development" /> 
    </div>

    <div className="dev-content"> 
        <h3>More above development</h3> 
        <p>We provide an End-to-End Product Development.</p>
        <p>From concept to deployment, we turn ideas into fully functional digital products.</p>
        <p>What we offer:</p>
    <ul>
      <li>Web & Mobile App Development</li>
      <li>Cross-Platform Development</li>
      <li>Product Architecture & Roadmapping</li>
    </ul>
    </div>
    </div> 
  );
};

export default Moredevelopment