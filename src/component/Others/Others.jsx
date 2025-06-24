import React from 'react'; 
import others from '../../assets/Otherservices.jpg'; 
import '../../styles/Others/Others.css'; 
import Footer from '../../utils/Footer/Footer';



function Others() {
return (
    <div>
        <div className='Others-image'>
            <img src={others} className='others-img' alt='Others' />
        </div>

        <div className='Others-content'>
            <h3>Others</h3> 
            <p>As a dynamic startup, <b>Meiporul Technologies</b> also provides <b>specialized services</b> to support businesses holistically across their project journey:</p>
            <ul>
                <li><b>Project Planning & Documentation</b> – Support in preparing DPRs, technical proposals, and BOQs.</li>
                <li><b>Energy Efficiency Consulting</b> – Basic energy audits and guidance on optimizing utilities.</li>
                <li><b>Training & Workshops</b> – Custom sessions on software tools (AutoCAD, Revit, Python basics) and industry best practices.</li>
                <li><b>Technical Recruitment Support</b> – Helping early-stage businesses find the right engineering or IT talent.</li>
                <li><b>Digital Presence Setup</b> – Assisting with website development, branding, and social media strategies.</li>
            </ul>
            <p>We understand the pace and challenges of growth. That’s why Meiporul Technologies positions itself not just as a service provider, but as a <b>collaborative partner</b> in your journey toward innovation and excellence.</p>
        </div>
        <Footer /> 
    </div>
); 
}; 
export default Others  