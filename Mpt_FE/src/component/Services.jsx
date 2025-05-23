import React from 'react'
import devicon from '../assets/s1.png';
import branding from '../assets/s2.png';
import design from '../assets/s4.png';
import marketing from '../assets/s5.png';
import service from '../assets/services.png';
import './Services.css';
import Footer from './Footer';

function Services() {
    return (
        <div>
            <div className='image-container'>
                <img src={service} className='services' alt="services" />

            </div>
            <h2>OUR SERVICES</h2>
            <div className='container'>
                <div className='image'>
                    <img src={devicon} className='image1' alt='developement' />
                </div>
                <div className='content'>
                    <h3>DEVELOPEMENT</h3>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. A debitis nemo molestiae fuga sed repellat aliquam vel rerum aliquid doloremque.</p>
                    <a className='btn' href='#'>MOre about developement</a>
                </div>

            </div>

            <div className='container'>
                <div className='image'>
                    <img src={branding} className='image2' alt='branding' />
                </div>
                <div className='content'>
                    <h3>DEVELOPEMENT</h3>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. A debitis nemo molestiae fuga sed repellat aliquam vel rerum aliquid doloremque.</p>
                    <a className='btn' href='#'>MOre about branding</a>
                </div>

            </div>

            <div className='container'>
                <div className='image'>
                    <img src={design} className='image3' alt='design' />
                </div>
                <div className='content'>
                    <h3>DEVELOPEMENT</h3>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. A debitis nemo molestiae fuga sed repellat aliquam vel rerum aliquid doloremque.</p>
                    <a className='btn' href='#'>MOre about design</a>
                </div>

            </div>


            <div className='container'>
                <div className='image'>
                    <img src={marketing} className='image4' alt='marketing' />
                </div>
                <div className='content'>
                    <h3>DEVELOPEMENT</h3>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. A debitis nemo molestiae fuga sed repellat aliquam vel rerum aliquid doloremque.</p>
                    <a className='btn' href='#'>MOre about marketing</a>
                </div>

            </div><br /><br />
            <Footer />
        </div>
    )
}

export default Services;