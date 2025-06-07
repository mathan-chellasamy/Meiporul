import React from 'react';
import '../../styles/Homestyle/Home.css';
import devicon from '../../assets/s1.png';
import branding from '../../assets/s2.png';
import design from '../../assets/s4.png';
import marketing from '../../assets/s5.png';
import home from '../../assets/home1.jpg';
import Footer from '../../utils/Footer/Footer';
function Home() {
  return (
    <div>
      <div className='image-container'>
        <div className='overlay'>
        <img src={home} className='home' alt="home" />
        </div>
        <div className='text'>MEIPORUL </div>
        <div className='text1'>TECHNOLOGY </div>
      </div>
      <section className="services-home">
    <div className="service-container">
      <div className="service-box">
        <img src={devicon} alt="Development" />
        <div>
          <h4>DEVELOPMENT</h4>
          <p>To meet intricate business requirements, we provide scalable, reliable solutions. In terms of security and quality, our development procedures meet international requirements. Every line of code is driven by accuracy, from architecture to deployment. We provide digital infrastructure to foster development and creativity.</p>
        </div>
      </div>
      <div className="service-box">
        <img src={branding} alt="Branding" />
        <div>
          <h4>BRANDING</h4>
          <p>Our brand identities are designed to inspire trust and command credibility. Our methodical methodology guarantees congruence among vision, voice and images. In auction sites with fierce rivalry, we position brands for sustained recognition. </p>
        </div>
      </div>
      <div className="service-box">
        <img src={design} alt="Design" />
        <div>
          <h4>DESIGN</h4>
          <p>Functional excellence and elegance are combined in our design concept. The purpose of every interface is to improve engagement, usability and clarity. We deliver enhanced user experiences by utilizing outstanding UX principles.</p>
        </div>
      </div>
      <div className="service-box">
        <img src={marketing} alt="Marketing" />
        <div>
          <h4>MARKETING</h4>
          <p>We provide quantifiable, data-driven marketing tactics. Our campaigns combine persuasive content with precise targeting. Every step of the process is optimized, from awareness to acquisition. </p>
        </div>
      </div>
    </div>
  
    
    {/*<a href="#" className="read-more">Read More →</a>*/}
  </section>
  <Footer/>
  </div>
  )
}

export default Home;