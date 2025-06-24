import React from 'react';
import testingsolutions from '../../assets/Testingsolution.jpg'; 
import '../../styles/Testingsolutions/Testingsolutions.css'; 
import Footer from '../../utils/Footer/Footer';




function Testingsolutions() {
    return (
<div>
        <div className='Testingsolutions-image'>
            <img src={testingsolutions} className='testingsolutions-img' alt='Testingsolutions' />
        </div>

        <div className='Testingsolutions-content'>
            <h3>Testing Solutions</h3> 
            <p>Meiporul Technologies provides a full range of testing solutions to guarantee the performance, functionality, and quality of software. Our QA team uses both automated and manual testing techniques, such as user acceptance testing (UAT), system testing, integration testing, and unit testing. To make sure every release satisfies global quality standards, we execute performance and API testing using tools like Selenium, JMeter, and Postman. Our continuous testing procedures, when incorporated into DevOps pipelines, improve delivery schedules while lowering risk and assisting in the early detection of faults.</p>
        </div>
        <Footer /> 
    </div> 
    ); 
    
}; 
export default Testingsolutions 