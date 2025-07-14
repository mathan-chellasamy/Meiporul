import React from "react";
import domainregistration from '../../assets/Domainregistration.png'; 
import '../../styles/Domainregistration/Domainregistration.css'; 
import Footer from "../../utils/Footer/Footer";




function Domainregistration() {
    return (
<div>
        <div className='Domainregistration-image'>
            <img src={domainregistration} className='domainregistration-img' alt='Domainregistration' />
        </div>

        <div className='Domainregistration-content'>
            <h3>Domain Registration</h3> 
            <p>Meiporul Technologies offers domain registration services as part of our end-to-end digital setup to assist clients in building a powerful online presence. We oversee safe registration procedures, DNS administration, and renewal services in addition to helping choose brand-aligned and SEO-friendly domain names. For unified digital identity control, our team integrates domain management with hosting services, offers multi-domain settings, and guarantees protection against domain hijacking.</p>
        </div>
        <Footer /> 
    </div> 
    ); 
    
}; 
export default Domainregistration;  