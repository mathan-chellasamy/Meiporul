import React from 'react'; 
import engineeringservices from '../../assets/Engineeringservices.jpg';  
import '../../styles/Engineeringservices/Engineeringservices.css'; 
import Footer from '../../utils/Footer/Footer';

function Engineeringservices() {
return (
    <div>
        <div className='Engineeringservices-image'>
            <img src={engineeringservices} className='Engineeringservices-img' alt='Engineeringservices' />
        </div>

        <div className='Engineeringservices-content'>
            <h3>Engineering Services</h3> 
            <p>Bridging concepts and implementation is the main goal of our engineering services. Using programs like SolidWorks, AutoCAD, and ANSYS, we assist clients with product design, 2D/3D modelling, prototyping, and simple simulations.</p>
            <p>We provide the technical know-how required to proceed, whether you're working on a small-scale automation project, optimizing a part, or creating a new consumer product. For startups and small manufacturers, we offer help with feasibility studies, technical documentation, and process improvement plans.</p>
        </div>
        <Footer /> 
    </div>
); 
}; 
export default Engineeringservices 
