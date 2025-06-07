import React from 'react';
import email from '../../assets/email.png';
import website from '../../assets/website.png';
import office from '../../assets/office.png';
import contact from '../../assets/contacts.jpg';
import '../../styles/Contactstyle/Contact.css';
import Footer from '../../utils/Footer/Footer';
function Contact() {
    return (
        <div>
            <div><div className='contactimage-container'>
                <img src={contact} className='contact' alt="contact" />
            </div>
                <h2>CONATCT</h2>
                <div className='contact-container'>
                    <div className='contact-card'>
                        <img src={email} alt="Mission" />
                        <h3>E-MAIL</h3>
                        <p>Official communication and support for business inquiries, technical support, or product information, please contact us at:</p>
                        <br></br>
                        <a href="mailto:techmeiporul@gmail.com">techmeiporul@gmail.com</a>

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
                </div>
            </div><br /><br />
            <Footer />
        </div>
     )
}

 export default Contact;