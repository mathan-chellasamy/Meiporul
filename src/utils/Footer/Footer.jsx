import React from 'react'
import '../../styles/Footerstyle/Footer.css';
import {Link} from 'react-router-dom';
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
            <h4>SERVICES</h4>
            <ul>
              <li><Link to="/itServices">IT Services</Link></li>
              <li><Link to="/civilService">CIVIL Services</Link></li>
              <li><Link to="engineeringService">Engineering Services</Link></li>
              <li><Link to="/mechService">Mechanical Services</Link></li>
              <li><a href='#'>Others</a></li>
            </ul>
          </div>
          <div>
            <h4>SOLUTIONS</h4>
            <ul>
              <li><a href='Networksolutions'>Network Solutions</a></li>
              <li><a href='Softwaresolutions'>Software Solutions</a></li>
              <li><a href='Testingsolutions'>Testing Solutions</a></li>
              <li><a href='Webdesigning'>Web Designing</a></li>
              <li><a href='Domainregistration'>Domain Registration</a></li>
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
        <p className="copyright">All Rights Reserved by Meiporul Technologies © 2025.</p>
      </footer>
    </div>
  )
}

export default Footer;