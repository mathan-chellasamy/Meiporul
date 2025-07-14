import React from 'react'
import devicon from '../../assets/developement.png';
import branding from '../../assets/brand.png';
import design from '../../assets/design.png';
import marketing from '../../assets/marketing.png';
import service from '../../assets/service.jpg';
import '../../styles/Servicestyle/Services.css';
import Footer from '../../utils/Footer/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import FadeInSection from '../FadeInSection/FadeInSection';
function Services() {
    return (
        <div>
            <div className='problemimg-container'>
                <img src={service} className='problemimg-container' alt="services" />

            </div>
            <h2>OUR SERVICES</h2>
            <h3 className='service-para'>"Innovative web craftsmanship tailored for measurable impact"</h3>
            <h3 className='service-para'>Our Expertise</h3>
            <div className='problemfull-container'>
                <FadeInSection>
                    <div className='problemmain-container'>
                        <div className='problemmain-image'>
                            <img src={devicon} className='image1' alt='developement' />
                        </div>
                        <div className='problemmain-content'>
                            <h3>DEVELOPEMENT</h3>
                            <p>We build scalable, secure, and user-first solutions that evolve with our customers’ needs.</p>
                            <p>We provide an End-to-End Product Development</p>
                            <p>From concept to deployment, we turn ideas into fully functional digital products.</p>
                            <p>What we offer:</p>
                            <ul>
                                <li> 	Web & Mobile App Development</li>
                                <li>Cross-Platform Development</li>
                                <li>Product Architecture & Roadmapping</li>
                            </ul>
                            <div className='d-flex justify-content-end align-items-center'>
                                {/* <a className='problemmain-btn' href='#'>More about branding</a> */}
                                <Link to="/moredev" className="btn btn-success">More</Link>
                            </div>

                        </div>

                    </div>
                </FadeInSection>
                <FadeInSection>
                    <div className='problemmain-container'>
                        <div className='problemmain-image'>
                            <img src={branding} className='image1' alt='branding' />
                        </div>
                        <div className='problemmain-content'>
                            <h3>BRANDING</h3>
                            <p>Build a Brand That Connects, Differentiates, and Endures</p>
                            <p>Bring your brand to across all digital touchpoints “from web to mobile to social”.</p>
                            <p>We support:</p>
                            <ul>
                                <li>Website Design & UI Styling</li>
                                <li>Branded Social Media Assets</li>
                                <li>	Presentation Decks & Marketing Collateral</li>
                                <li>	Style Guides for Dev Teams</li>
                            </ul>
                            <div className='d-flex justify-content-end align-items-center'>
                                {/* <a className='problemmain-btn' href='#'>More about branding</a>*/}
                                <Link to="/morebrand" className="btn btn-success">More</Link>
                            </div>
                        </div>

                    </div>
                </FadeInSection>
                <FadeInSection>
                    <div className='problemmain-container'>
                        <div className='problemmain-image'>
                            <img src={design} className='image1' alt='design' />
                        </div>
                        <div className='problemmain-content'>
                            <h3>DESIGN</h3>
                            <p>Design that’s consistent with your brand identity across all touchpoints.</p>
                            <p>Whether you're building a product from scratch or refining an existing one, our design team blends creativity with strategy to help you stand out and succeed.</p>
                            <ul>
                                <li>	UI/UX Roadmapping</li>
                                <li>	Style Guides & Brand Assets</li>
                                <li>	Handoff for Development (Figma, Zeplin)</li>
                                <li>	Responsive Web & Mobile Design</li>
                            </ul>
                            <div className='d-flex justify-content-end align-items-center'>
                                {/* <a className='problemmain-btn' href='#'>More about branding</a>*/}
                                <Link to="/moredesign" className="btn btn-success">More</Link>
                            </div>
                        </div>

                    </div>
                </FadeInSection>
                <FadeInSection>
                    <div className='problemmain-container'>
                        <div className='problemmain-image'>
                            <img src={marketing} className='image1' alt='marketing' />
                        </div>
                        <div className='problemmain-content'>
                            <h3>MARKETING</h3>
                            <p>
                                We drive growth through data-driven marketing tailored to your product, audience, and business stage.
                                Our multi-channel strategies ensure maximum reach, engagement, and ROI.</p>
                            <ul>
                                <li>	Google Ads & YouTube</li>
                                <li>	Facebook & Instagram Ads</li>
                                <li>	LinkedIn Ads</li>
                                <li>	X (Twitter) Ads</li>
                                <li>	Website & Landing Page Optimization</li>
                                <li>	YouTube Channel Marketing</li>
                                <li>	Email Campaigns & Automation</li>

                            </ul>
                            <div className='d-flex justify-content-end align-items-center'>
                                {/* <a className='problemmain-btn' href='#'>More about branding</a>*/}
                                <Link to="/moremarket" className="btn btn-success">More</Link>
                            </div>
                        </div>
                    </div>
                </FadeInSection>
            </div><br /><br />
            <Footer />
        </div>
    )
}

export default Services;