import React from 'react'
import '../../styles/Footerstyle/Footer.css';
import { Link } from 'react-router-dom';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faGlobe } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
function Footer() {
  return (
    <div>
      <footer>
        <div className="footer-grid">
          <div>
            <h4>QUICK LINKS</h4>
            <ul>
              <li><a href='Home'>Home</a></li>
              <li><a href='About'>About us</a></li>
              <li><a href='Products'>Products</a></li>
              <li><a href='Solutions'>Solutions</a></li>
              <li><a href='Contact'>Contact us</a></li>
            </ul>
          </div>
          <div>
            <h4><Link to="/services" style={{ color: "#3be73b",textDecoration:"none" }}>SERVICES</Link></h4>
            <ul>
              <li><Link to="/Itservice">IT Services</Link></li>
              <li><Link to="/civilservice">CIVIL Services</Link></li>
              <li><Link to="/Engineerservice">Engineering Services</Link></li>
              <li><Link to='/mechanicalservices'>Mechanical Services</Link></li>
              <li><Link to="/others">Others</Link></li>
            </ul>
          </div>
          <div>
            <h4><Link to="/solutions" style={{ color: "#3be73b",textDecoration:"none" }}>SOLUTIONS</Link></h4>
            <ul>
              <li><Link to="/networksolution" >Network Solution</Link></li>
              <li><Link to="/softwaresolution">Software Solution</Link></li>
              <li><Link to="/testingsolution">Testing Solution</Link></li>
              <li><Link to="/webdesign">Web Designing</Link></li>
              <li><Link to="/Domainregister">Domain Registration</Link></li>
            </ul>
          </div>
          <div>
            <h4>PRODUCTS</h4>
            <ul>
              <li><Link to="/products">Aeden</Link></li>
              <li><Link to="/products">Thiruula</Link></li>
              <li><Link to="/products">Digital Twin</Link></li>

            </ul>
          </div>
        </div>
        {/* <div className='d-flex justify-content-center align-items-center footer-icon-contact' style={{}}>
          <FontAwesomeIcon icon={faEnvelope} style={{height:"25px"}}/>
          <FontAwesomeIcon icon={faGlobe} style={{height:"25px"}}/>
          <FontAwesomeIcon icon={faLinkedin} style={{height:"25px"}}/>
        </div> */}
        <p className="copyright">All Rights Reserved by Meiporul Technologies © 2025.</p>
      </footer>
    </div>
  )
}

export default Footer;