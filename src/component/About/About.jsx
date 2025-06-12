import React from 'react';
import '../../styles/Aboutstyle/About.css';
import mission from '../../assets/mission.png';
import vision from '../../assets/vision.png';
import values from '../../assets/values.png';
import about from '../../assets/about.jpg';
import Footer from '../../utils/Footer/Footer';
function About() {
    return (
        <div>
            <div className='aboutimage-container'>
                <img src={about} className='about' alt="about" />

            </div>
            
            <h2>WHAT DRIVES US</h2>
            <div className='about-container'>
                <div className='about-card'>
                    <img src={mission} alt="Mission" />
                    <h3>OUR MISSION</h3>
                    <p>To develop and deliver innovative, reliable and scalable technology solutions that enable our clients to achieve operational excellence, unlock new opportunities and drive sustainable growth.</p>
                </div>


                <div className='about-card'>
                    <img src={vision} alt="vision" />
                    <h3>OUR VISION</h3>
                    <p>To be a global leader in technology innovation and transforming industries, empowering organizations, and enhancing everyday experiences through cutting-edge digital solutions</p>
                </div>

                <div className='about-card'>
                    <div className='values' >
                    <img  src={values}  alt="values" />
                    
                    <h3>OUR VALUES</h3>
                    <p>We innovate with purpose, building technology that drives progress. We commit to excellence in every solution we deliver. We act with integrity, transparency, and accountability. We prioritize our clients, fostering trust through collaboration.</p>
                </div>
                </div>
            </div><br /><br />
            <h2>ABOUT US</h2>
            <div className='about-para'>
            <p>Utilizing technology to tackle practical problems and facilitate digital transformation across sectors is the only goal that motivates us at Meiporul Technologies. We are a forward-thinking technology firm that specializes in providing scalable, secure and creative solutions that meet the changing demands of contemporary organizations. Based on the values of creativity, honesty and quality, Meiporul Technologies has made a name for itself as a reliable partner for businesses looking to adopt digital advancement. Highly qualifies experts with extensive knowledge in fields like software development, cloud computing, artificial intelligence, cyber security and data analytics and Business analytics. We work closely with our customers to completely understand their objectives, difficulties, and industry dynamics before developing customized technological solutions. We approach each engagement as a strategic collaboration and are dedicated to establishing enduring bonds founded on openness and mutual success. In the future, Meiporul Technologies is committed to growing our worldwide presence, making investments in cutting-edge technology, and providing game-changing solutions that influence the course of events. In order to improve the world, we are dedicated to not just developing technology but also to applying it sensibly and morally. Meiporul Technologies is your go-to technology partner whether you want to establish brand-new platforms, improve your digital skills, or update existing infrastructure.</p>
            </div>
            <Footer />
        </div>
    )
}

export default About;