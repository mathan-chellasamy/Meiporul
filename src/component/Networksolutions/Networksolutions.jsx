import React from 'react';
import networksolutions from '../../assets/Networksolution.jpg'; 
import '../../styles/Networksolutions/Networksolutions.css'; 
import Footer from '../../utils/Footer/Footer';



function Networksolutions() {
    return (
<div>
        <div className='Networksolutions-image'>
            <img src={networksolutions} className='networksolutions-img' alt='Networksolutions' />
        </div>

        <div className='Networksolutions-content'>
            <h3>Network Solutions</h3> 
            <p>Meiporul Technologies provides scalable and reliable network solutions that are customized to meet your business's requirements. Network security audits, firewall deployment, LAN/WAN configuration, VPN setup, and end-to-end network architecture design are all included in our services. We guarantee fault tolerance, high availability, and smooth network component integration. Our staff ensures optimal network throughput and reduced downtime through proactive monitoring and performance optimization, allowing organizations to continue uninterrupted mission-critical activities.</p>
        </div>
        <Footer /> 
    </div> 
    ); 
    
}; 
export default Networksolutions 