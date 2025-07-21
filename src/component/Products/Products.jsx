import React from 'react';
import productlogo from '../../assets/product.jpg';
import product123 from '../../assets/smartai.png';
import product124 from '../../assets/devotional.png';
import product125 from '../../assets/product123.png';
import '../../styles/Productstyle/Products.css';
import Footer from '../../utils/Footer/Footer';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
function Products() {
  const location = useLocation();

  useEffect(() => {
    if(location.hash){
      const id= location.hash.replace("#","");
      const element = document.getElementById(id);
      if(element){
       const headerOffset=80
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const OffsetPosition=elementPosition-headerOffset;
        window.scrollTo({
          top:OffsetPosition,
          behavior:'smooth'
        });
      }
    }
  }, [location]);
  return (
    <>
      <div className='productimage-container'>
        <img src={productlogo} className='productlogo' alt="productlogo" />
      </div>
      <h2>PRODUCTS</h2>
      <div className='product-container'>
        <div className='product-card'>
          <div className='product-image'>
            <img src={product123} alt='product1' />
          </div>
          <div className='product-detail'>
            <h3 className='product-title'id='aedan'>Aedan- Smart Exam Gen </h3>
            <p><span >Smart Exam Gen</span> is an AI-powered tool that predicts exam questions and generates accurate answers instantly. Upload your syllabus, choose your subject, and let the platform do the rest. Download ready-made question papers and answers in seconds. Perfect for students, educators, and institutions to save time and boost preparation. Sign up now to simplify your exam workflow with one smart solution.
            </p>
          </div>
        </div>

        <div className='product-card'>
          <div className='product-image'>
            <img src={product124} alt='product2' />
          </div>
          <div className='product-detail'>
            <h3 className='product-title' id='thiruula'>Thiruula- MPT Devotional App </h3>
            <p><span>MPT Devotional App</span>  is a comprehensive mobile guide to the temples of Tenkasi district. It provides detailed information including temple history, architecture, timings, and location. Each site is documented with precise and reliable data for cultural and spiritual travelers. Designed to assist tourists and devotees in planning seamless temple visits. Explore Tenkasi’s rich heritage with MPT is your trusted devotional travel companion.</p>
          </div>
        </div>

        <div className='product-card'>
          <div className='product-image'>
            <img src={product125} alt='product1' />
          </div>
          <div className='product-detail'>
            <h3 className='product-title'id="digitaltwin"> Digital Twin </h3>
            <p><span>Digital Twin</span> Meiporul empowers mechanical industries with Digital Twin Technology, combining IoT and AI for real-time equipment monitoring, predictive maintenance, and process optimization. Our solutions reduce downtime, enhance efficiency, and support sustainability by minimizing waste and energy use. Meiporul drives smart, data-driven decisions for cost-effective, future-ready industrial operations.
            </p>
          </div>
        </div>
      </div>
      {/*<a href="#" className="more">More Products →</a><br /><br />*/}
      <br></br>
      <Footer />
    </>
  )
}

export default Products;