import React from 'react'
import './Footer.css'
function Footer() {
  return (
    <div>
      <footer>
        <div className="footer-grid">
          <div>
            <h4>QUICK LINKS</h4>
            <ul>
              <li>About us</li>
              <li>Contact us</li>
              <li>Home</li>
              <li>Products</li>
              <li>Solutions</li>
            </ul>
          </div>
          <div>
            <h4>SERVICES</h4>
            <ul>
              <li>IT Services</li>
              <li>CIVIL Services</li>
              <li>Engineering Services</li>
              <li>Mechanical Services</li>
              <li>Others</li>
            </ul>
          </div>
          <div>
            <h4>SOLUTIONS</h4>
            <ul>
              <li>Network Solutions</li>
              <li>Software Solutions</li>
              <li>Testing Solutions</li>
              <li>Web Designing</li>
              <li>Domain Registration</li>
            </ul>
          </div>
          <div>
            <h4>PRODUCTS</h4>
            <ul>
              <li>Product 1</li>
              <li>Product 2</li>
              <li>Product 3</li>
              <li>Product 4</li>
            </ul>
          </div>
        </div>
        <p className="copyright">All Rights Reserved by Meiporul Technologies © 2025.</p>
      </footer>
    </div>
  )
}

export default Footer;