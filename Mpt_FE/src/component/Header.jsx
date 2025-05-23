import React from 'react'
import logo from '../assets/logo.png';

import About from '../component/About';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import './Header.css'

function Header() {
  return (
    <div>
      <nav className='navbar'>
        <div className='logo'>

          <img src={logo} alt="logo" />
        </div>
        <nav>
          <ul className='nav-list'>
            <li><a href="/Home">Home</a></li>
            <li><a href="/About">About</a></li>
            <li><a href="/Products">Products</a></li>
            <li><a href="/Services">Services</a></li>
            <li><a href="/Solutions">Solutions</a></li>
            <li><a href="/Careers">Careers</a></li>
            <li><a href="/Students">Students</a></li>
            <li><a href="/Contact">Contact</a></li>
            <a href="#" className="login-btn">login</a>
          </ul>

        </nav>

      </nav>
      


    </div>
  )
}

export default Header