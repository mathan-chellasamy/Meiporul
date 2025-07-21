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
                                    <p>Explore Meiporul Technologies’ official website for services, product updates, and technical resources. Access documentation, discover innovations, and stay ahead with real-time insights and support—all in one place.</p>
                                    <div className='d-flex justify-content-center align-items-center m-3'>
                                        {/* <FontAwesomeIcon icon={faGlobe} /> <a href="www.meiporul.in" style={{ color: "#0ca10cff" }}> Our website</a> */}
                                     <button className='btn btn-success'><a href="www.meiporul.in" target="_blank" style={{color:"white",textDecoration:"none"}}>Visit our website</a></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-12 col-md-4 col-lg-3'>
                            <div className='card  contact-postcards' style={{ height: "auto" }} >
                                <FontAwesomeIcon icon={faLinkedin} className="icon m-3" style={{ height: "120px", color: "#0081a7" }} />
                                <div className='card-body contact-webs'>
                                    <h4 className='card-title' >Linked in</h4>
                                    <p>At Meiporul Technologies, we deliver scalable IT solutions and data-driven strategies that drive real-world impact. Join us in shaping the digital future through innovation, collaboration, and excellence. Follow us for insights, careers, and updates.
                                    </p>
                                    <div className='d-flex justify-content-center align-items-center m-3'>
                                        {/* <FontAwesomeIcon icon={faLink} /> <a href="https://www.linkedin.com/in/meiporul-technologies-227315374?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" style={{ color: "#0ca10cff" ,fontSize:"15px"}}>Linkedin</a> */}
                                    <button className='btn btn-success'><a href="https://www.linkedin.com/in/meiporul-technologies-227315374?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" style={{color:"white",textDecoration:"none"}}>Visit our Linkedin</a></button>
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
                                       For official visits or meetings, you're welcome at our registered office—our central hub for strategic operations, effective collaboration, and client engagement. Please contact us in advance to schedule appointments.</p>
                                    <p className='mt-4' style={{ color: "#008000", display: "inline-block",fontSize:"15px"  }}> <FontAwesomeIcon icon={faLocationDot} style={{ color: "black" }} />Visit us at: 73A, 87 North Street, Ayikudy, Tenkasi – 627852.</p>
                                </div>
                            </div>
                        </div>
                        <div className='col-12 col-md-4 col-lg-3'>
                            <div className='card  contact-postcards' style={{ height: "auto" }}>
                                <FontAwesomeIcon icon={faEnvelope} className="icon m-3" style={{ height: "120px", color: "#02c39a" }} />
                                <div className='card-body contact-webs'>
                                    <h4 className='card-title' >Email us</h4>
                                    <p>For business inquiries, technical support, or product details, email us with relevant information for prompt assistance. Meiporul Technologies is committed to delivering timely, clear, and reliable support tailored to your needs.</p>
                                    <div className='d-flex justify-content-center align-items-center m-3'>
                                        {/* <FontAwesomeIcon icon={faEnvelope} />  <a href="mailto:techmeiporul@gmail.com" style={{ color: "#0ca10cff",fontSize:"15px" }}> techmeiporul@gmail.com</a> */}
                                        <button className='btn btn-success'><a href="mailto:techmeiporul@gmail.com" style={{color:"white",textDecoration:"none"}}>Send us mail</a></button>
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