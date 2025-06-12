import React from 'react'
import '../../styles/Footerstyle/Footer.css';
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
              <li><a href='#'>IT Services</a></li>
              <li><a href='#'>CIVIL Services</a></li>
              <li><a href='#'>Engineering Services</a></li>
              <li><a href='#'>Mechanical Services</a></li>
              <li><a href='#'>Others</a></li>
            </ul>
          </div>
          <div>
            <h4>SOLUTIONS</h4>
            <ul>
              <li><a href='#'>Network Solutions</a></li>
              <li><a href='#'>Software Solutions</a></li>
              <li><a href='#'>Testing Solutions</a></li>
              <li><a href='#'>Web Designing</a></li>
              <li><a href='#'>Domain Registration</a></li>
            </ul>
          </div>
          <div>
            <h4>PRODUCTS</h4>
            <ul>
              <li><a href='#'>Aeden</a></li>
              <li><a href='#'>Thiruula</a></li>
              <li><a href='#'>LMS</a></li>
              
            </ul>
          </div>
        </div>
        <p className="copyright">All Rights Reserved by Meiporul Technologies © 2025.</p>
      </footer>
    </div>
  )
}

export default Footer;