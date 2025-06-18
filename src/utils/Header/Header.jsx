import React from 'react'
import logo from '../../assets/logo.png';

import About from '../../component/About/About';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/Headerstyle/Header.css';
import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {Link} from 'react-router-dom';
function Header() {
  const navMenuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navMenuRef.current &&
        !navMenuRef.current.contains(event.target) &&
        !event.target.classList.contains('hamburger')
      ) {
        navMenuRef.current.classList.remove('show');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const handleHamburgerClick = () => {
    if (navMenuRef.current) {
      navMenuRef.current.classList.toggle('show');
    }
  };
  useEffect(() => {
    if (navMenuRef.current) {
      navMenuRef.current.classList.remove('show');
    }
  }, [location]);

  return (
    <div position-fixed>
      <div className='navbar'>
        <div className='logo'>
          <img src={logo} alt="logo" />
        </div>
        <nav className="nav-menu" id="navMenu" ref={navMenuRef}>

          <li><NavLink to="/home" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
          <li><NavLink to="/About" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
          <li><NavLink to="/Products" className={({ isActive }) => isActive ? 'active' : ''}>Products</NavLink></li>
          <li><NavLink to="/Services" className={({ isActive }) => isActive ? 'active' : ''}>Services</NavLink></li>
          <li><NavLink to="/Solutions" className={({ isActive }) => isActive ? 'active' : ''}>Solutions</NavLink></li>
          <li><NavLink to="/Careers" className={({ isActive }) => isActive ? 'active' : ''}>Careers</NavLink></li>
          <li><NavLink to="/Interns" className={({ isActive }) => isActive ? 'active' : ''}>Interns</NavLink></li>
          <li><NavLink to="/Contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
          <Link to="/login" className="login-btn">login</Link>
        </nav>
        <div className="hamburger" id="hamburger" onClick={handleHamburgerClick}>&#9776;</div>
      </div>
    </div>
  );
}

export default Header