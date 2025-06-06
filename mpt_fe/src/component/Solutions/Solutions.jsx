import React from 'react';

import ns from '../../assets/ns.png';
import ss from '../../assets/ss.png';
import ts from '../../assets/ts.png';
import wb from '../../assets/wb.png';
import dr from '../../assets/dr.png';
import solution from '../../assets/solution1.jpg';
import '../../styles/Solutionstyle/Solutions.css';
import Footer from '../../utils/Footer/Footer';
import Moresolution from  '../moresolution/moresolution';
import { useNavigate } from 'react-router-dom';

function Solutions() {
    const navigate = useNavigate();
    return (
        <div>
            <div className='image-container'>
                <img src={solution} className='solution' alt="solution" />

            </div>
            <h2>SOLUTIONS</h2>
            <h4 className='solution-h4' >We develop smarter technologies that have practical applications.</h4>
            <div className='solution-para'>
            
            <h4 >In a digital-first world, network is the backbone of everything you do. In Meiporul Technologies, we deliver flexible and secure network solutions tailored to help startups and growing companies stay connected, protected, and ready to scale.</h4>
            </div>
            <div className='solutionfull-container'>
            <div className='solution-container'>
                <div className='solution-grid'>
                    <img src={ns} className='ns' alt='ns' />
                     </div>
                    <div className='solution-content'>
                        <h3>NETWORK SOLUTIONS</h3>
                        <p><span>We design and implement tailored network infrastructures based on your operational needs and growth goals.</span></p>
                    </div>
                    </div>
                    
               
            <div className='solution-container'>
                <div className='solution-grid'>
                    <img src={ss} className='ss' alt='ss' />
                     </div>
                    <div className='solution-content'>
                        <h3>SOFTWARE SOLUTIONS</h3>
                        <p ><span>Software solutions help businesses to do things faster, smarter, and better using different technology.</span></p>
                    <p>Your network serves as the basis for cloud access, business continuity, collaboration, and security in today's interconnected world. Meiporul Technologies provides sophisticated, cutting-edge network solutions that guarantee enterprise-level security, flawless connectivity, and excellent performance.</p>
                    </div>
                    </div>
                
                <div className='solution-container'>
                <div className='solution-grid'>
                    <img src={ts} className='ts' alt='ts' />
                     </div>
                    <div className='solution-content'>
                        <h3>TESTING SOLUTIONS</h3>
                        <p ><span>We Meiporul Technologies confidently produce high-quality software.</span></p>
                    <p>Software quality cannot be compromised. Our Testing Solutions at Meiporul Technologies guarantee that your applications are dependable, safe, and prepared for deployment. We assist in identifying problems early and guarantee seamless cross-platform user experiences, from manual testing to complete automation and performance validation.</p>
                    </div>
                    </div>

                   <div className='solution-container'>
                <div className='solution-grid'>
                    <img src={wb} className='wb' alt='wb' />
                     </div>
                    <div className='solution-content'>
                        <h3>WEB DESIGNING</h3>
                        <p ><span>Create Engaging Designs where Experience That Makes a Difference.</span></p>
                    <p>Beautiful layouts are just one aspect of our web design services. We design websites with a purpose that represent your company, improve user experience, and produce tangible commercial outcomes. From planning to implementation, we create scalable, responsive, and conversion-oriented websites that meet your objectives.</p>
                    </div>
                    </div>
               
                 <div className='solution-container'>
                <div className='solution-grid'>
                    <img src={dr} className='dr' alt='dr' />
                    </div>
                    <div className='solution-content'>
                        <h3>DOMAIN REGISTRATION</h3>
                        <p ><span>Identify Yourself Online with Confidence</span></p>
                        <p>The first step in creating an online presence is registering a domain. Meiporul Technologies provides easy and safe domain registration services to assist you in locating, protecting, and maintaining the ideal web address for your company.</p>
                    </div>
                    </div>
                
            </div>
           
           <button onClick={() => navigate('/moresolution')}>more about solution </button><br /><br />
            <Footer />
        </div>
    )
}

export default Solutions;