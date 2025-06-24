import React from 'react';
import softwaresolutions from '../../assets/Softwaresolution.jpg'; 
import '../../styles/Softwaresolutions/Softwaresolutions.css'; 
import Footer from '../../utils/Footer/Footer';


function Softwaresolutions() {
    return (
<div>
        <div className='Softwaresolutions-image'>
            <img src={softwaresolutions} className='softwaresolutions-img' alt='Softwaresolutions' />
        </div>

        <div className='Softwaresolutions-content'>
            <h3>Software Solutions</h3> 
            <p>Our software products are designed to propel digital transformation in a variety of sectors. Our area of expertise is full-stack software development, which includes SaaS platforms, enterprise software, and custom applications. Meiporul Technologies creates software solutions that are secure, scalable, and agile by utilizing open-source frameworks, Java, Python. From requirements collection and UI/UX design to coding, integration, and maintenance, we adhere to SDLC best practices to make sure every solution meets the needs of users and the client's business objectives.</p>
        </div>
        <Footer /> 
    </div> 
    ); 
    
}; 
export default Softwaresolutions 