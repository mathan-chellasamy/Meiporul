import React from 'react';
import email from '../assets/email.png';
import website from '../assets/website.png';
import office from '../assets/office.png';
import contact from '../assets/contact.png';
import './Contact.css';
import Footer from './Footer';
function Contact() {
    return (
        <div>
            <div><div className='image-container'>
                <img src={contact} className='contact' alt="contact" />
            </div>
                <h2>CONATCT</h2>
                <div className='container'>
                    <div className='card'>
                        <img src={email} alt="Mission" />
                        <h3>E-MAIL</h3>
                        <p>To be a trusted partner for our clients, delivering innovative solutions that drive their success and growth.</p>
                    </div>


                    <div className='card'>
                        <img src={website} alt="website" />
                        <h3>WEBSITE</h3>
                        <p>To be a global leader in technology solutions, empowering businesses to achieve their full potential.</p>
                    </div>
                    <div className='card'>
                        <img src={office} alt="office address" />
                        <h3>ADDRESS</h3>
                        <p>To be a trusted partner for our clients, delivering innovative solutions that drive their success and growth.</p>
                    </div>
                </div>
            </div><br /><br />
            <Footer />
        </div>
     )
}

 export default Contact;