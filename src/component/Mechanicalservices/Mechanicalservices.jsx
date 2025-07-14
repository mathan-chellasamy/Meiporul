import React from 'react'; 
import mechanicalservices from '../../assets/Mechanicalservices2.jpg'; 
import '../../styles/Mechanicalservices/Mechanicalservices.css'; 
import Footer from '../../utils/Footer/Footer';

function Mechanicalservices() {
return (
    <div>
        <div className='Mechanicalservices-image'>
            <img src={mechanicalservices} className='mechanicalservices-img' alt='Mechanicalservices' />
        </div>

        <div className='Mechanicalservices-content'>
            <h3>Mechanical Services</h3> 
            <p><b>Meiporul Technologies</b> provides practical and efficient Mechanical Services for commercial, residential, and industrial needs. Our capabilities include HVAC system design, plumbing, piping layouts, and mechanical part design.</p>
            <p>Using tools like Revit MEP and AutoCAD Mechanical, we focus on creating systems that are energy-efficient, easy to maintain, and cost-effective. We also offer support for preventive maintenance planning, helping clients extend equipment lifespan and reduce downtime through structured servicing schedules.</p>
        </div>
        <Footer /> 
    </div>
); 
}; 
export default Mechanicalservices 