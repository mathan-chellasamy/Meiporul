import React from 'react'; 
import civilservices from '../../assets/Civilservices.jpg'; 
import '../../styles/CIVILservices/CIVILservices.css'; 
import Footer from '../../utils/Footer/Footer';

function CIVILservices() {
return (
    <div>
        <div className='CIVILservices-image'>
            <img src={civilservices} className='Civilservices-img' alt='Civilservices' />
        </div>

        <div className='CIVILservices-content'>
            <h3>CIVIL Services</h3> 
            <p>Every phase of any infrastructure or construction project will benefit from the structure and accuracy that our civil services are intended to provide. Meiporul Technologies guarantees that every project is managed with care and compliance, from site planning and layout design to structural engineering and execution.</p>
            <p>We provide comprehensive designs, BOQs, and DPRs that comply with local building standards and IS codes using programs like AutoCAD and Revit. We work on small-scale industrial, commercial, and residential construction projects. Additionally, in order to increase long-term value, we use eco-friendly products and water conservation methods.</p>
        </div>
        <Footer /> 
    </div>
); 
}; 
export default CIVILservices
