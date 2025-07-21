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
                <h3 style={{ background: "linear-gradient(90deg,green,white)", color: "white" }}>Other Service</h3>
                <p className='others-mains'>Innovation Beyond Boundaries – Empowering with Extended Solutions</p>
                <p>At Meiporul Technologies, our services are not limited to engineering and IT development alone. As a forward-thinking startup operating from a remote location, we extend our capabilities to offer a wider range of digital and technical services — all designed to empower businesses and individuals in today’s connected world.</p>
                <p>Every service we provide is powered by our remote-first, cloud-enabled team, using the latest digital platforms, industry tools, and collaborative technology.</p>
                <p className='others-subhead'> Internship & Training Programs,Building Tomorrow’s Workforce, Remotely</p>
                <p>We believe in nurturing talent at the grassroots level. Our remote internship and training programs are designed for:</p>
                <p >Final year college students</p>
                <p>Freshers entering the tech field</p>
                <p >Housewives looking to restart careers</p>
                <p>Freelancers seeking upskilling</p>
                <p>We offer structured, mentor-led training in areas like Python, React.js, Java, Digital Marketing, UI/UX Design, Flutter, and Excel tools, with certificates and hands-on projects provided at the end of the program.</p>
                <p className='others-subhead'> Digital Marketing & Branding Support , Grow Your Digital Identity with Confidence</p>
                <p >We help businesses grow their online presence through strategic SEO, content development, social media management, Google Ads, and branding design. Our remote digital marketing team uses tools like Google Analytics, Semrush, and Canva to create result-oriented campaigns, even from our remote base.</p>
                <p className='others-subhead'>Web Hosting & Domain Registration , Get Online the Smart Way</p>
                <p >Our IT team assists clients with domain name registration, cloud-based hosting, SSL certificate installation, and website migration. We provide secure, fast, and reliable hosting solutions through AWS, DigitalOcean, or shared servers — all remotely configured.</p>
                <p className='others-subhead'>Data Entry & Documentation Services , Accuracy. Speed. Confidentiality.</p>
                <p >For businesses needing back-office support, we offer remote data entry, digital archiving, Excel-based reporting, and professional documentation services. Every task is performed securely and with precision — making it ideal for startups, consultants, and small businesses.</p>
                <p>Tech Support & Maintenance (Remote Assistance) , Your Tech Backbone – From Anywhere</p>
                <p>Our support team provides on-demand IT troubleshooting, server monitoring, software updates, system backups, and remote desktop assistance for businesses that need a reliable technical partner without physical IT staff.</p>
                <p className='others-subhead'>Freelance Project Collaboration , Flexible Solutions for Freelancers and Small Teams</p>
                <p>We collaborate with freelancers, solopreneurs, and small agencies to help complete IT and engineering projects on a contract basis. Whether it’s a CAD model, a backend API, or a marketing landing page — our team can support short-term, deadline-driven remote tasks.</p>
                <p className='others-mains'>Why Choose Meiporul Technologies?</p>
                <p><span>Remote & Reliable: </span>Every service is designed to be delivered 100% online.</p>
                <p><span>Skilled Professionals: </span>Technical experts from IT, civil, mechanical, and design domains.</p>
                <p><span>Flexible & Scalable: </span>Start small, grow fast — we adapt to your needs.</p>
                <p><span>Client-Focused:  </span>Transparent communication, timely delivery, and end-to-end support.</p>
                <p><span>Rooted in Vision:   </span> Though we’re based in a remote area, we serve clients globally.</p>
                <p className='others-mains'>Let’s Grow Together</p>
                <p>Whether you’re a startup, a student, a freelancer, or a business owner — Meiporul Technologies is here to support your journey with reliable, tech-driven services from a remote-first company that’s committed to excellence.
                </p>
                <p>Get in touch today and explore how our other services can benefit your digital goals.</p>

            </div>
            <Footer />
        </div>
    );
};
export default Others  