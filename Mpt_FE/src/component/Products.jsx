import React from 'react';
import productlogo from '../assets/productlogo.png';
import product123 from '../assets/product123.png';
import './Products.css';
import Footer from './Footer';
function Products() {
  return (
    <>
      <div className='image-container'>
        <img src={productlogo} className='productlogo' alt="productlogo" />
      </div>
      <h2>PRODUCT</h2>
      <div className='container'>
        <div className='card'>
          <div className='image'>
            <img src={product123} alt='product1' />
          </div>
          <div className='detail'>
            <div className='title'> PRODUCT 1 </div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt eaque dolores, consequatur suscipit harum laudantium quae aspernatur quia amet omnis?
            </p>
          </div>
        </div>

        <div className='card'>
          <div className='image'>
            <img src={product123} alt='product2' />
          </div>
          <div className='detail'>
            <div className='title'> PRODUCT 2 </div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt eaque dolores, consequatur suscipit harum laudantium quae aspernatur quia amet omnis?
            </p>
          </div>
        </div>
      </div>
      <a href="#" className="more">More Products →</a><br /><br />
      <Footer />
    </>
  )
}

export default Products;