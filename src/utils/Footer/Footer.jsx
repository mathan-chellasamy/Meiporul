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
            <h4><Link to="/services" style={{color:"#00A100"}}>SERVICES</Link></h4>
            <ul>
              <li><Link to="/Itservice">IT Services</Link></li>
              <li><Link to="/civilservice">CIVIL Services</Link></li>
              <li><Link to="/Engineerservice">Engineering Services</Link></li>
              <li><Link to='/mechanicalservices'>Mechanical Services</Link></li>
              <li><Link to="/others">Others</Link></li>
            </ul>
          </div>
          <div>
            <h4><Link to="/solutions" style={{color:"#00A100"}}>SOLUTIONS</Link></h4>
            <ul>
              <li><Link to="/networksolution" >Network Solutions</Link></li>
              <li><Link to="/softwaresolution">Software Solutions</Link></li>
              <li><Link to="/testingsolution">Testing Solutions</Link></li>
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
        <p className="copyright">All Rights Reserved by Meiporul Technologies © 2025.</p>
      </footer>
    </div>
  )
}

export default Footer;