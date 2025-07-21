// import React from 'react'
// import logo from '../../assets/logo.png';
// import { useAuth } from '../../component/Context/Context';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faUser } from '@fortawesome/free-solid-svg-icons';
// import About from '../../component/About/About';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import '../../styles/Headerstyle/Header.css';
// import { useRef } from 'react';
// import { NavLink } from 'react-router-dom';
// import { useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import { Link } from 'react-router-dom';
// import { useState } from 'react';
// import axios from 'axios'
// function Header() {
//   const navMenuRef = useRef(null);
//   const location = useLocation();
//   const { user, setUser } = useAuth();
//   const [Modalmessage, setModalmessage] = useState('')
//   const [Modalmodel, setModalmodel] = useState('')
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 768);
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   // ❌ Remove setTimeout (causes delay and flicker)
//   const toggleDropdown = (menu) => {
//     setOpenDropdown(prev => (prev === menu ? null : menu));
//   };
//   useEffect(() => {
//     if (!isMobile) {
//       const handleClickOutside = (event) => {
//         if (
//           navMenuRef.current &&
//           !navMenuRef.current.contains(event.target) &&
//           !event.target.closest('.dropdown-toggle')
//         ) {
//           navMenuRef.current.classList.remove('show');
//           setOpenDropdown(null);
//         }
//       };
//       document.addEventListener('mousedown', handleClickOutside);
//       return () => document.removeEventListener('mousedown', handleClickOutside);
//     }
//   }, [isMobile]);



//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       // if tap is outside nav menu AND not on a dropdown-toggle
//       if (
//         navMenuRef.current &&
//         !navMenuRef.current.contains(event.target) &&
//         !event.target.closest('.dropdown-toggle')
//       ) {
//         navMenuRef.current.classList.remove('show');
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const handleHamburgerClick = () => {
//     if (navMenuRef.current) {
//       navMenuRef.current.classList.toggle('show');
//     }
//   };
//   useEffect(() => {
//     if (navMenuRef.current) {
//       navMenuRef.current.classList.remove('show');

//     }
//     setOpenDropdown(null);
//   }, [location]);
//   useEffect(() => {
//     const handleClickOutside = (event) => {

//       if (navMenuRef.current && !navMenuRef.current.contains(event.target)) {
//         navMenuRef.current.classList.remove('show');
//         setOpenDropdown(null);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);
//   const handlelogout = () => {
//     const userId = localStorage.getItem('userId');
//     if (!userId) {
//       alert("No user logged in.");
//       return;
//     }

//     axios.post(`https://api.meiporul.in/user_auth/logout?user_id=${userId}`)
//       .then(response => {
//         const status = response.data?.detail?.status;
//         const message = response.data?.detail?.message;

//         if (status === "success" && message === "User logged out successfully") {
//           localStorage.removeItem('userId');
//           setUser(null);
//           setModalmessage("Thank you for visiting , Logout successfully");
//           setModalmodel(true);
//         } else {
//           setModalmessage("Unexpected response. Please try again.");
//           setModalmodel(true)
//         }
//       })
//       .catch(error => {
//         console.error("The error is", error);
//         setModalmessage("Logout failed. Please try again.");
//         setModalmodel(true)
//       });
//   };


//   return (
//     <div>
//       <div className='navbar'>
//         <div className='logo'>
//           <img src={logo} alt="logo" />
//         </div>
//         <nav className="nav-menu" id="navMenu" ref={navMenuRef}>

//           <li ><NavLink to="/home" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
//           <li ><NavLink to="/About" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
//           {/*################################################################################################*/}
//           {/* <li className='dropdown'>
//             <p className='dropdown-toggle' onClick={() => toggleDropdown('products')}><NavLink to="/products">
//               Products
//             </NavLink></p>
//             <ul className={`dropdown-menu ${openDropdown === 'products' ? 'show' : ''}`}>
//               <li><NavLink
//                 to="/products#aedan"
//                 className={({ isActive }) =>
//                   `Header-dropdown-products ${isActive ? 'not-active' : ''}`
//                 }
//               >
//                 Aedan
//               </NavLink></li>
//               <li><NavLink
//                 to="/products#aedan"
//                 className={({ isActive }) =>
//                   `Header-dropdown-products ${isActive ? 'not-active' : ''}`
//                 }
//               >
//                 Thiruula
//               </NavLink></li>
//               <li><NavLink to="/products#digitaltwin" className={({isActive})=>`Header-dropdown-products ${isActive?'not-active':''}`}>Digital Twin</NavLink></li>
//             </ul>
//           </li>

//           <li className='dropdown'>
//             <p className='dropdown-toggle' onClick={() => toggleDropdown('services')}><NavLink to="/services">Services</NavLink></p>
//             <ul className={`dropdown-menu ${openDropdown === 'services' ? 'show' : ''}`} >
//               <li><NavLink to="/moredev">Development</NavLink></li>
//               <li><NavLink to="/morebrand">Branding</NavLink></li>
//               <li><NavLink to="/moredesign">Designs</NavLink></li>
//               <li><NavLink to="/moremarket">Marketing</NavLink></li>
//             </ul>
//           </li>
//           <li className='dropdown'>
//             <p className='dropdown-toggle' onClick={() => toggleDropdown('solutions')}><NavLink to="/solutions">Solutions</NavLink></p>
//             <ul className={`dropdown-menu ${openDropdown === 'solutions' ? 'show' : ''}`} style={{ whiteSpace: 'nowrap' }}>
//               <li><NavLink to="/networksolution">Network solution</NavLink></li>
//               <li><NavLink to="/softwaresolution">Software solution</NavLink></li>
//               <li><NavLink to="/testingsolution">Testing Solution</NavLink></li>
//               <li><NavLink to="/webdesign">Web Design</NavLink></li>
//               <li><NavLink to="/Domainregister">Domain-Registration</NavLink></li>
//             </ul>
//           </li> */}
//           {/*################################################################################################*/}
//           {/* PRODUCTS DROPDOWN */}
//           <li className="dropdown">
//             {isMobile ? (
//               <p className="dropdown-toggle" onClick={() => toggleDropdown('products')}>
//                 <NavLink to="/products">Products</NavLink>
//               </p>
//             ) : (
//               <NavLink to="/products" className="dropdown-toggle" >Products</NavLink>
//             )}
//             <ul className={`dropdown-menu ${openDropdown === 'products' ? 'show' : ''}`}>
//               <li className='nav-lists'><NavLink to="/products#aedan" className={({ isActive }) =>
//                 `Header-dropdown-products ${isActive ? 'not-active' : ''}`
//               }>Aedan</NavLink></li>
//               <li className='nav-lists'><NavLink to="/products#thiruula" className={({ isActive }) =>
//                 `Header-dropdown-products ${isActive ? 'not-active' : ''}`
//               }>Thiruula</NavLink></li>
//               <li className='nav-lists'><NavLink to="/products#digitaltwin" className={({ isActive }) => `Header-dropdown-products ${isActive ? 'not-active' : ''}`}>Digital Twin</NavLink></li>
//             </ul>
//           </li>

//           {/* SERVICES DROPDOWN */}
//           <li className="dropdown">
//             {isMobile ? (
//               <p className="dropdown-toggle" onClick={() => toggleDropdown('services')}>
//                 <NavLink to="/services">Services</NavLink>
//               </p>
//             ) : (
//               <NavLink to="/services" className="dropdown-toggle">Services</NavLink>
//             )}
//             <ul className={`dropdown-menu ${openDropdown === 'services' ? 'show' : ''}`}>
//               <li className='nav-lists'><NavLink to="/moredev">Development</NavLink></li>
//               <li className='nav-lists'><NavLink to="/morebrand">Branding</NavLink></li>
//               <li className='nav-lists'><NavLink to="/moredesign">Designs</NavLink></li>
//               <li className='nav-lists'><NavLink to="/moremarket">Marketing</NavLink></li>
//             </ul>
//           </li>

//           {/* SOLUTIONS DROPDOWN */}
//           <li className="dropdown">
//             {isMobile ? (
//               <p className="dropdown-toggle" onClick={() => toggleDropdown('solutions')}>
//                 <NavLink to="/solutions">Solutions</NavLink>
//               </p>
//             ) : (
//               <NavLink to="/solutions" className="dropdown-toggle">Solutions</NavLink>
//             )}
//             <ul className={`dropdown-menu ${openDropdown === 'solutions' ? 'show' : ''}`}>
//               <li className='nav-lists'><NavLink to="/networksolution">Network Solution</NavLink></li>
//               <li className='nav-lists'><NavLink to="/softwaresolution">Software Solution</NavLink></li>
//               <li className='nav-lists'><NavLink to="/testingsolution">Testing Solution</NavLink></li>
//               <li className='nav-lists'><NavLink to="/webdesign">Web Design</NavLink></li>
//               <li className='nav-lists'><NavLink to="/Domainregister">Domain-Registration</NavLink></li>
//             </ul>
//           </li>

//           <li ><NavLink to="/Careers" className={({ isActive }) => isActive ? 'active' : ''}>Careers</NavLink></li>
//           <li ><NavLink to="/Interns" className={({ isActive }) => isActive ? 'active' : ''}>Interns</NavLink></li>
//           <li ><NavLink to="/Contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
//           {/* <Link to="/login" className="login-btn">login</Link> */}
//           {user ? (
//             <div>

//               {/* <Link to="/profile"> <FontAwesomeIcon icon={faUser} className='profile profile-head' /></Link> */}
//               <button onClick={handlelogout} className='btn btn-danger profile'>Signout</button>
//             </div>
//           ) :
//             <><Link to="/login" className="login-btn">login</Link>
//               <Link to="/signup" className='login-btn'>Signup</Link></>
//           }
//         </nav>
//         <div className="hamburger" id="hamburger" onClick={handleHamburgerClick}>&#9776;</div>
//       </div>
//       {Modalmodel && (
//         <div className='modal fade show d-block' tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
//           <div className='modal-dialog'>
//             <div className='modal-content'>
//               <div className='modal-header'>

//                 {/* <h3 className='modal-title'>Log out</h3> */}
//                 <button className='btn-close' onClick={() => { setModalmodel(false) }}></button>
//               </div>
//               <div className='modal-body'>
//                 <p>{Modalmessage}</p>
//               </div>
//               <div className='modal-footer'>
//                 <button className='btn btn-success ' onClick={() => { setModalmodel(false) }}>Close</button>
//               </div>
//             </div>
//           </div>
//         </div>


//       )
//       }
//     </div >
//   );
// }

// export default Header;
import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../component/Context/Context';
import logo from '../../assets/logo.png';
import '../../styles/Headerstyle/Header.css';
import axios from 'axios';

function Header() {
  const navMenuRef = useRef(null);
  const location = useLocation();
  const { user, setUser } = useAuth();

  const [Modalmessage, setModalmessage] = useState('');
  const [Modalmodel, setModalmodel] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const handleResize = () => setIsMobile(window.innerWidth <= 768);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleDropdown = (menu) => {
    setOpenDropdown(prev => (prev === menu ? null : menu));
  };

  const handleClickOutside = (event) => {
    if (
      navMenuRef.current &&
      !navMenuRef.current.contains(event.target) &&
      !event.target.closest('.dropdown-toggle')
    ) {
      navMenuRef.current.classList.remove('show');
      setOpenDropdown(null);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleHamburgerClick = () => {
    if (navMenuRef.current) {
      navMenuRef.current.classList.toggle('show');
    }
  };

  useEffect(() => {
    if (navMenuRef.current) navMenuRef.current.classList.remove('show');
    setOpenDropdown(null);
  }, [location]);

  const handlelogout = () => {
    const userId = localStorage.getItem('userId');
    if (!userId) return alert("No user logged in.");
    axios.post(`https://api.meiporul.in/user_auth/logout?user_id=${userId}`)
      .then(res => {
        const { status, message } = res.data?.detail || {};
        if (status === "success" && message === "User logged out successfully") {
          localStorage.removeItem('userId');
          setUser(null);
          setModalmessage("Thank you for visiting, Logout successfully");
        } else {
          setModalmessage("Unexpected response. Please try again.");
        }
        setModalmodel(true);
      }).catch(() => {
        setModalmessage("Logout failed. Please try again.");
        setModalmodel(true);
      });
  };

  return (
    <div>
      <div className='navbar'>
        <div className='logo'>
          <img src={logo} alt="logo" />
        </div>
        <nav className="nav-menu" ref={navMenuRef}>
          <li><NavLink to="/home">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>

          {/* Products Dropdown */}
          <li className='dropdown'>
            {isMobile ? (
              <NavLink
                to="/products"
                className="dropdown-toggle"
                onClick={(e) => {
                  e.preventDefault(); // prevent immediate navigation
                  toggleDropdown('products');
                }}
                onDoubleClick={() => {
                  // Allow double click to go to the page
                  window.location.href = "/products";
                }}
              >
                Products
              </NavLink>
            ) : (
              <NavLink to="/products" className="dropdown-toggle">Products</NavLink>
            )}

            <ul className={`dropdown-menu ${openDropdown === 'products' ? 'show' : ''}`}>
              <li><NavLink to="/products#aedan"className={({active})=> `Header-dropdown-products ${active ? 'not-active' : ''}`} >Aedan</NavLink></li>
              <li><NavLink to="/products#thiruula" className={({active})=>`Header-dropdown-products ${active?'not-active':''}`}>Thiruula</NavLink></li>
              <li><NavLink to="/products#digitaltwin"className={({active})=>`Header-dropdown-products ${active ? 'not-active':''}`}>Digital Twin</NavLink></li>
            </ul>
          </li>

          {/* Services Dropdown */}
          <li className='dropdown'>
               {isMobile ? (
              <NavLink
                to="/services"
                className="dropdown-toggle"
                onClick={(e) => {
                  e.preventDefault(); // prevent immediate navigation
                  toggleDropdown('services');
                }}
                onDoubleClick={() => {
                  // Allow double click to go to the page
                  window.location.href = "/services";
                }}
              >
                Services
              </NavLink>
            ) : (
              <NavLink to="/services" className="dropdown-toggle">Services</NavLink>
            )}
            <ul className={`dropdown-menu ${openDropdown === 'services' ? 'show' : ''}`}>
              <li><NavLink to="/moredev">Development</NavLink></li>
              <li><NavLink to="/morebrand">Branding</NavLink></li>
              <li><NavLink to="/moredesign">Designs</NavLink></li>
              <li><NavLink to="/moremarket">Marketing</NavLink></li>
            </ul>
          </li>

          {/* Solutions Dropdown */}
          <li className='dropdown'>
         {isMobile ? (
              <NavLink
                to="/solutions"
                className="dropdown-toggle"
                onClick={(e) => {
                  e.preventDefault(); // prevent immediate navigation
                  toggleDropdown('solutions');
                }}
                onDoubleClick={() => {
                  // Allow double click to go to the page
                  window.location.href = "/solutions";
                }}
              >
                Solutions
              </NavLink>
            ) : (
              <NavLink to="/solutions" className="dropdown-toggle">Solution</NavLink>
            )}
            <ul className={`dropdown-menu ${openDropdown === 'solutions' ? 'show' : ''}`}>
              <li><NavLink to="/networksolution">Network Solution</NavLink></li>
              <li><NavLink to="/softwaresolution">Software Solution</NavLink></li>
              <li><NavLink to="/testingsolution">Testing Solution</NavLink></li>
              <li><NavLink to="/webdesign">Web Design</NavLink></li>
              <li><NavLink to="/Domainregister">Domain-Registration</NavLink></li>
            </ul>
          </li>

          <li><NavLink to="/careers">Careers</NavLink></li>
          <li><NavLink to="/interns">Interns</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>

          {user ? (
            <button onClick={handlelogout} className='btn btn-danger profile'>Signout</button>
          ) : (
            <>
              <Link to="/login" className="login-btn">Login</Link>
              <Link to="/signup" className="login-btn">Signup</Link>
            </>
          )}
        </nav>
        <div className="hamburger" onClick={handleHamburgerClick}>&#9776;</div>
      </div>

      {Modalmodel && (
        <div className='modal fade show d-block' style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className='modal-header'>
                <button className='btn-close' onClick={() => setModalmodel(false)}></button>
              </div>
              <div className='modal-body'>
                <p>{Modalmessage}</p>
              </div>
              <div className='modal-footer'>
                <button className='btn btn-success' onClick={() => setModalmodel(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
