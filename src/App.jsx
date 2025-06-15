import React from 'react'
import Header from '././utils/Header/Header';
import Home from '././component/Home/Home';
import Footer from '././utils/Footer/Footer';
import About from '././component/About/About';
import Products from '././component/Products/Products';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Solutions from '././component/Solutions/Solutions';
import Careers from '././component/Careers/Careers';
import Interns from './component/Interns/Interns';
import Contact from '././component/Contact/Contact';
import Services from '././component/Services/Services';
import Moresolution from '././component/moresolution/moresolution'
import Positions from './component/Positions/Positions';
import Login from './component/login/Login';
import Signup from './component/Signup/Signup';  



function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/moresolution" element={<Moresolution />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/interns" element={<Interns />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/positions" element={<Positions />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup/>}/>
        </Routes>

      </Router>
      {/* <Header /> */}
      {/* <Home />
      <Footer /> */}
    </>
  )
}
export default App;
