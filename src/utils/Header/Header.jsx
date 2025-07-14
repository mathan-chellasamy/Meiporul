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
import { useState } from 'react';
import axios from 'axios'
function Header() {
  const navMenuRef = useRef(null);
  const location = useLocation();
  const { user, setUser } = useAuth();
  const [Modalmessage, setModalmessage] = useState('')
  const [Modalmodel, setModalmodel] = useState('')
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };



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
    setOpenDropdown(null);
  }, [location]);
  useEffect(() => {
    const handleClickOutside = (event) => {

      if (navMenuRef.current && !navMenuRef.current.contains(event.target)) {
        navMenuRef.current.classList.remove('show');
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const handlelogout = () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert("No user logged in.");
      return;
    }

    axios.post(`https://api.meiporul.in/user_auth/logout?user_id=${userId}`)
      .then(response => {
        const status = response.data?.detail?.status;
        const message = response.data?.detail?.message;

        if (status === "success" && message === "User logged out successfully") {
          localStorage.removeItem('userId');
          setUser(null);
          setModalmessage("Thank you for visiting , Logout successfully");
          setModalmodel(true);
        } else {
          setModalmessage("Unexpected response. Please try again.");
          setModalmodel(true)
        }
      })
      .catch(error => {
        console.error("The error is", error);
        setModalmessage("Logout failed. Please try again.");
        setModalmodel(true)
      });
  };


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
            <p className='dropdown-toggle' onClick={() => toggleDropdown('products')}><NavLink to="/products">
              Products
            </NavLink></p>
            <ul className={`dropdown-menu ${openDropdown === 'products' ? 'show' : ''}`}>
              <li><NavLink
                to="/products#aedan"
                className={({ isActive }) =>
                  `Header-dropdown-products ${isActive ? 'not-active' : ''}`
                }
              >
                Aedan
              </NavLink></li>
              <li><NavLink
                to="/products#aedan"
                className={({ isActive }) =>
                  `Header-dropdown-products ${isActive ? 'not-active' : ''}`
                }
              >
                Thiruula
              </NavLink></li>
              <li><NavLink to="/products#digitaltwin" className={({isActive})=>`Header-dropdown-products ${isActive?'not-active':''}`}>Digital Twin</NavLink></li>
            </ul>
          </li>

          <li className='dropdown'>
            <p className='dropdown-toggle' onClick={() => toggleDropdown('services')}><NavLink to="/services">Services</NavLink></p>
            <ul className={`dropdown-menu ${openDropdown === 'services' ? 'show' : ''}`} >
              <li><NavLink to="/moredev">Development</NavLink></li>
              <li><NavLink to="/morebrand">Branding</NavLink></li>
              <li><NavLink to="/moredesign">Designs</NavLink></li>
              <li><NavLink to="/moremarket">Marketing</NavLink></li>
            </ul>
          </li>
          <li className='dropdown'>
            <p className='dropdown-toggle' onClick={() => toggleDropdown('solutions')}><NavLink to="/solutions">Solutions</NavLink></p>
            <ul className={`dropdown-menu ${openDropdown === 'solutions' ? 'show' : ''}`} style={{ whiteSpace: 'nowrap' }}>
              <li><NavLink to="/networksolution">Network solution</NavLink></li>
              <li><NavLink to="/softwaresolution">Software solution</NavLink></li>
              <li><NavLink to="/testingsolution">Testing Solution</NavLink></li>
              <li><NavLink to="/webdesign">Web Design</NavLink></li>
              <li><NavLink to="/Domainregister">Domain-Registration</NavLink></li>
            </ul>
          </li>
          <li><NavLink to="/Careers" className={({ isActive }) => isActive ? 'active' : ''}>Careers</NavLink></li>
          <li><NavLink to="/Interns" className={({ isActive }) => isActive ? 'active' : ''}>Interns</NavLink></li>
          <li><NavLink to="/Contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
          {/* <Link to="/login" className="login-btn">login</Link> */}
          {user ? (
            <div>

              {/* <Link to="/profile"> <FontAwesomeIcon icon={faUser} className='profile profile-head' /></Link> */}
              <button onClick={handlelogout} className='btn btn-danger profile'>Signout</button>
            </div>
          ) :
            <><Link to="/login" className="login-btn">login</Link>
              <Link to="/signup" className='login-btn'>Signup</Link></>
          }
        </nav>
        <div className="hamburger" id="hamburger" onClick={handleHamburgerClick}>&#9776;</div>
      </div>
      {Modalmodel && (
        <div className='modal fade show d-block' tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className='modal-header'>

                {/* <h3 className='modal-title'>Log out</h3> */}
                <button className='btn-close' onClick={() => { setModalmodel(false) }}></button>
              </div>
              <div className='modal-body'>
                <p>{Modalmessage}</p>
              </div>
              <div className='modal-footer'>
                <button className='btn btn-success ' onClick={() => { setModalmodel(false) }}>Close</button>
              </div>
            </div>
          </div>
        </div>


      )
      }
    </div >
  );
}

export default Header;