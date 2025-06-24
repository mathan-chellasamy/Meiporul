import React from "react";
import webdesigning from '../../assets/Webdesign.jpg';  
import '../../styles/Webdesigning/Webdesigning.css'; 
import Footer from "../../utils/Footer/Footer";



function Webdesigning() {
    return (
<div>
        <div className='Webdesigning-image'>
            <img src={webdesigning} className='webdesigning-img' alt='Webdesigning' />
        </div>

        <div className='Webdesigning-content'>
            <h3>Web Designing</h3> 
            <p>We develop visually appealing, responsive, and intuitive websites that offer consistent user experiences on all platforms. Our design approach uses HTML5, CSS3, JavaScript, and frameworks like React and Bootstrap to combine aesthetically pleasing design with useful features that are focused on the user. We prioritize mobile-first design, accessibility guidelines, and layouts that are optimized for performance. Every website is expertly designed to represent our clients' brand identities, guaranteeing maximum user engagement, quicker load speeds, and higher conversion rates.</p>
        </div>
        <Footer /> 
    </div> 
    ); 
    
}; 
export default Webdesigning 