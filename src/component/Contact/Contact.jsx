import React from 'react';
import email from '../../assets/mail.jpg';
import website from '../../assets/websites.jpg';
import office from '../../assets/office.png';
import contact from '../../assets/contacts.jpg';
import '../../styles/Contactstyle/Contact.css';
import Footer from '../../utils/Footer/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faGlobe } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faLink } from '@fortawesome/free-solid-svg-icons';
function Contact() {
    return (
        <div>
            <div><div className='contactimage-container'>
                <img src={contact} className='contact' alt="contact" />
            </div>
                <h2>CONTACT US</h2>
                {/* <div className='contact-container'>
                    <div className='contact-card'>
                        <img src={email} alt="Mission" />
                        <h3>E-MAIL</h3>
                        <p>Official communication and support for business inquiries, technical support, or product information, please contact us at:</p>
                        <br></br>
                        
                        <a href="mailto:techmeiporul@gmail.com" style={{textDecoration:"none"}}>techmeiporul@gmail.com</a>

                    </div>


                    <div className='contact-card'>
                        <img src={website} alt="website" />
                        <h3>WEBSITE</h3>
                        <p>Explore our digital presence visit our official website for product updates, documentation, and service access:</p>
                       <a href='#'></a>
                    </div>
                    <div className='contact-card'>
                        <img src={office} alt="office address" />
                        <h3>ADDRESS</h3>
                        <p>Registered office location for correspondence or in-person visits, reach us at: </p>
                           <div className='address'>
                            73A,87 North street,
                            Ayikudy,
                            Tenkasi-627852.
                       </div>
                    </div>
                </div> */}
                <div className='container-fluid'>
                    <div className='row'>
                        <div className='col-12 col-md-4 col-lg-3'>
                            <div className='card contact-postcards' style={{ height: "auto" }}>
                                <FontAwesomeIcon icon={faGlobe} className="icon m-3" style={{ height: "120px", color: "#02c39a" }} />
                                <div className='card-body contact-webs'>
                                    <h4 className='card-title' >Website</h4>
                                    <p>Discover our full range of services, product updates, and technical resources at our official website is your gateway to solutions, insights, and real-time support.
                                        Access detailed documentation, explore innovations, and stay informed on latest developments. Designed for ease and clarity, our platform connects you to everything Meiporul Technologies offers.
                                        Visit now and experience the future of digital transformation with us.</p>
                                    <div  className='d-flex justify-content-center align-items-center m-3'>
                                          <FontAwesomeIcon icon={faGlobe}/> <a href="www.meiporul.in"style={{color:"#0ca10cff"}}> Our website</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                             <div className='col-12 col-md-4 col-lg-3'>
                            <div className='card  contact-postcards' style={{ height: "auto" }} >
                                <FontAwesomeIcon icon={faLinkedin} className="icon m-3" style={{ height: "120px", color: "#0081a7" }} />
                                <div className='card-body contact-webs'>
                                    <h4 className='card-title' >Linked in</h4>
                                    <p>Innovation meets real-world impact.
                                        We specialize in delivering scalable IT solutions, data-driven strategies, and intelligent infrastructure.
                                        Our mission is to empower businesses through technology that transforms, connects, and grows.
                                        Join us as we shape the future across industries through collaboration, insight, and excellence. Follow us for updates, career opportunities, and thought leadership in the digital space.
                                        .</p>
                                    <div  className='d-flex justify-content-center align-items-center m-3'>
                                        <FontAwesomeIcon icon={faLink} /> <a href="https://www.linkedin.com/in/meiporul-technologies-227315374?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"style={{color:"#0ca10cff"}}>Linkedin</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                          <div className='col-12 col-md-4 col-lg-3'>
                            <div className='card contact-postcards' style={{ height: "auto" }}>
                                <FontAwesomeIcon icon={faLocationDot} className="icon m-3" style={{ height: "120px", color: "#669bbc" }} />

                                <div className='card-body contact-webs'>
                                    <h4 className='card-title' >Location</h4>
                                    <p>
                                        For official correspondence or scheduled visits, we welcome you to our registered office.
                                        Our location serves as the central hub for operations, collaboration, and client engagement.
                                        We’re committed to providing a professional, accessible, and welcoming environment.
                                        Please contact us in advance for appointments or meetings at the office.</p>
                                        <p className='mt-4' style={{color:"#008000",display:"inline-block"}}> <FontAwesomeIcon icon={faLocationDot} style={{color:"black"}}/>Visit us at: 73A, 87 North Street, Ayikudy, Tenkasi – 627852.</p>
                                </div>
                            </div>
                        </div>
                        <div className='col-12 col-md-4 col-lg-3'>
                            <div className='card  contact-postcards' style={{ height: "auto" }}>
                                <FontAwesomeIcon icon={faEnvelope} className="icon m-3" style={{ height: "120px", color: "#02c39a" }} />
                                <div className='card-body contact-webs'>
                                    <h4 className='card-title' >Email us</h4>
                                    <p>For official communication, business inquiries, technical assistance, or product details, please reach out to us via email. Our dedicated team is committed to providing timely and effective support tailored to your needs. To ensure prompt service, kindly include relevant information in your message. We value your partnership and strive to deliver clear and helpful responses.
                                        Contact Meiporul Technologies today for expert guidance and reliable assistance.</p>
                                    <div className='d-flex justify-content-center align-items-center m-3'>
                                        <FontAwesomeIcon icon={faEnvelope} />  <a href="mailto:techmeiporul@gmail.com"style={{color:"#0ca10cff"}}> techmeiporul@gmail.com</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        
                        
                        
                    </div>
                </div>
            </div><br /><br />
            <Footer />
        </div>
    )
}

export default Contact;