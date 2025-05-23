import React from 'react';
import './About.css';
import mission from '../assets/mission.png';
import vision from '../assets/vision.png';
import values from '../assets/values.png';
import about from '../assets/about.png';
import Footer from './Footer';
function About() {
    return (
        <div>
            <div className='image-container'>
                <img src={about} className='about' alt="about" />

            </div>
            <h2>WHAT DRIVES US</h2>
            <div className='container'>
                <div className='card'>
                    <img src={mission} alt="Mission" />
                    <h3>OUR MISSION</h3>
                    <p>To be a trusted partner for our clients, delivering innovative solutions that drive their success and growth.</p>
                </div>


                <div className='card'>
                    <img src={vision} alt="vision" />
                    <h3>OUR VISION</h3>
                    <p>To be a global leader in technology solutions, empowering businesses to achieve their full potential.</p>
                </div>
                <div className='card'>
                    <img src={values} alt="values" />
                    <h3>OUR VALUES</h3>
                    <p>To be a trusted partner for our clients, delivering innovative solutions that drive their success and growth.</p>
                </div>
            </div><br /><br />
            <Footer />
        </div>
    )
}

export default About;