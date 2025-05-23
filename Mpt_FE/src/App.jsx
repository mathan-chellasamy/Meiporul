import React from 'react'
import Header from './component/Header';
import Home from './component/Home';
import Footer from './component/Footer';
import About from './component/About';
import Products from './component/Products';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Solutions from './component/Solutions';
import Careers from './component/Careers';
import Students from './component/Students';
import Contact from './component/Contact';
import Services from './component/Services';


function App() {
  return (
    <>
    <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/students" element={<Students />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
      {/* <Header /> */}
      {/* <Home />
      <Footer /> */}
    </>
  )
}
export default App;
