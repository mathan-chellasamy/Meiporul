import React from 'react';
import './Home.css';
import devicon from '../assets/s1.png';
import branding from '../assets/s2.png';
import design from '../assets/s4.png';
import marketing from '../assets/s5.png';
import home from '../assets/home.png';
import Footer from './Footer';
function Home() {
  return (
    <div>
      <div className='image-container'>
        <img src={home} className='home' alt="home" />
        <div className='text'>MEIPORUL </div>
        <div className='text1'>TECHNOLOGY </div>
      </div>
      <section className="services">
    <div className="service-container">
      <div className="service-box">
        <img src={devicon} alt="Development" />
        <div>
          <h4>DEVELOPMENT</h4>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>
      </div>
      <div className="service-box">
        <img src={branding} alt="Branding" />
        <div>
          <h4>BRANDING</h4>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>
      </div>
      <div className="service-box">
        <img src={design} alt="Design" />
        <div>
          <h4>DESIGN</h4>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>
      </div>
      <div className="service-box">
        <img src={marketing} alt="Marketing" />
        <div>
          <h4>MARKETING</h4>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>
      </div>
    </div>
  
    
    <a href="#" className="read-more">Read More →</a>
  </section>
  <Footer/>
  </div>
  )
}

export default Home;