import React from 'react'
import logo from '../../assets/logo.png';
import { useAuth } from '../../component/Context/Context';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import About from '../../component/About/About';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/Headerstyle/Header.css';
import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
function Header() {
  const navMenuRef = useRef(null);
  const location = useLocation();
  const { user, setUser } = useAuth();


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
  const handlelogout = (e) => {
    const StoredId=localStorage.getItem('userId')
    setUser(null)
    alert("log out successfully")
  }

  return (
    <div>
      <div className='navbar'>
        <div className='logo'>
          <img src={logo} alt="logo" />
        </div>
        <nav className="nav-menu" id="navMenu" ref={navMenuRef}>

          <li><NavLink to="/home" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
          <li><NavLink to="/About" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
          <li className='dropdown'>
            <span className='dropdown-toggle'>Products</span>
            <ul className='dropdown-menu'>
              <li><NavLink to="/products">Aedan</NavLink></li>
              <li><NavLink to="/products">Thiruulla</NavLink></li>
              <li><NavLink to="/products">Digital Twin</NavLink></li>
            </ul>
          </li>
          <li className='dropdown'>
            <span className='dropdown-toggle'>Services</span>
            <ul className='dropdown-menu'>
              <li><NavLink to="/moredev">Development</NavLink></li>
              <li><NavLink to="/morebrand">Branding</NavLink></li>
              <li><NavLink to="/moredesign">Designs</NavLink></li>
              <li><NavLink to="/moremarket">Marketing</NavLink></li>
            </ul>
          </li>
          <li className='dropdown'>
            <span className='dropdown-toggle'>Solutions</span>
            <ul className='dropdown-menu'>
              <li><NavLink to="/products">Network solutions</NavLink></li>
              <li><NavLink to="/products">Software solutions</NavLink></li>
              <li><NavLink to="/products">Testing Solutions</NavLink></li>
              <li><NavLink to="/products">Web Design</NavLink></li>
              <li><NavLink to="/products">Domain-Registration</NavLink></li>
            </ul>
          </li>
          <li><NavLink to="/Careers" className={({ isActive }) => isActive ? 'active' : ''}>Careers</NavLink></li>
          <li><NavLink to="/Interns" className={({ isActive }) => isActive ? 'active' : ''}>Interns</NavLink></li>
          <li><NavLink to="/Contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
          {/* <Link to="/login" className="login-btn">login</Link> */}
          {user ? (
            <div>
              
            <Link to="/profile"> <FontAwesomeIcon icon={faUser} className='profile profile-head' /></Link>
              <button onClick={handlelogout} className='btn btn-danger profile'>Signout</button>
            </div>
          ) :
            <><Link to="/login" className="login-btn">login</Link>
              <Link to="/signup" className='login-btn'>Signup</Link></>
          }
        </nav>
        <div className="hamburger" id="hamburger" onClick={handleHamburgerClick}>&#9776;</div>
      </div>
    </div>
  );
}

export default Header;