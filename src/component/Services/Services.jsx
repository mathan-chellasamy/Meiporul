import React from 'react'
import devicon from '../../assets/developement.png';
import branding from '../../assets/brand.png';
import design from '../../assets/design.png';
import marketing from '../../assets/marketing.png';
import service from '../../assets/services1.jpg';
import '../../styles/Servicestyle/Services.css';
import Footer from '../../utils/Footer/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
function Services() {
    return (
        <div>
            <div className='problemimg-container'>
                <img src={service} className='problemimg-container' alt="services" />

            </div>
            <h2>OUR SERVICES</h2>
            <h3 className='service-para'>From idea to launch, we help to design, build, and iterate digital products that users love.</h3>
            <h3 className='service-para'>Services include:</h3>
            <div className='problemfull-container'>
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
                        <div className='d-flex justify-content-center align-items-center'>
                            <a className='problemmain-btn' href='#'>More about branding</a>
                            <Link to="/moredev" className="btn btn-success">More about our Development</Link>
                        </div>

                    </div>

                </div>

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
                        <div className='d-flex justify-content-center align-items-center'>
                            {/* <a className='problemmain-btn' href='#'>More about branding</a>*/}
                            {/* <Link to="/morebrand" className="btn btn-success">More about our brands</Link> */}
                        </div>
                    </div>

                </div>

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
                        <div className='d-flex justify-content-center align-items-center'>
                            {/* <a className='problemmain-btn' href='#'>More about branding</a>*/}
                            <Link to="/moredesign" className="btn btn-success">More about our designs</Link>
                        </div>
                    </div>

                </div>


                <div className='problemmain-container'>
                    <div className='problemmain-image'>
                        <img src={marketing} className='image1' alt='marketing' />
                    </div>
                    <div className='problemmain-content'>
                        <h3>MARKETING</h3>
                        <p>We ensure for a Data-Driven Marketing That Fuels Growth</p>
                        <p>We create smart, goal-oriented marketing strategies aligned with your product, audience, and growth stage.</p>
                        <p>We market through </p>
                        <ul>
                            <li>	Google Ads & YouTube</li>
                            <li>	LinkedIn & Twitter Ads</li>

                        </ul>
                        <div className='d-flex justify-content-center align-items-center'>
                            {/* <a className='problemmain-btn' href='#'>More about branding</a>*/}
                            <Link to="/moremarket" className="btn btn-success">More about our Marketing</Link>
                        </div>
                    </div>
                </div>
            </div><br /><br/>
            <Footer />
        </div>
    )
}

export default Services;