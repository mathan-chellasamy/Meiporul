import React from 'react'; 
import itservices from '../../assets/ITservices.jpg';  
import '../../styles/ITservices/ITservices.css'; 
import Footer from '../../utils/Footer/Footer';

function ITservices() {
return (
    <div>
        <div className='ITservices-image'>
            <img src={itservices} className='Itservices-img' alt='Itservices' />
        </div>

        <div className='ITservices-content'>
            <h3>IT Services</h3> 
            <p><b>Meiporul Technologies</b> provides scalable and flexible IT solutions that are designed to satisfy the changing demands of small and startup companies. Custom software development, web and mobile applications, and cloud deployment through AWS and Google Cloud are among our services. From network configuration and automated backups to device monitoring, we assist businesses in setting up secure IT infrastructure.</p>
            <p>Safety comes first. We advise clients on digital hygiene and compliance procedures while putting firewalls, data encryption, and regular backups into place. Our IT services prioritize efficiency, dependability, and design that is ready for expansion, whether we are developing a new system or refining an old one.</p>
        </div>
        <Footer /> 
    </div>
); 
}; 
export default ITservices 