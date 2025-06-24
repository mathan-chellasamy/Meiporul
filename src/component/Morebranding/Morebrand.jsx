import React from 'react'; 
import brand from '../../assets/Morebrand.jpg'; 
import '../../styles/Morebrand/Morebrand.css'; 
import Footer from '../../utils/Footer/Footer';


function Morebrand() {

    return (
        <div>
        <div className="brand-image">
            <img src={brand} className='brand-img' alt="Brand" />
        </div>

        <div className="brand-content"> 
            <h3>More Brands</h3> 
            <p>Bring your brand to across all digital touchpoints “from web to mobile to social".</p>
            <p>What we offer:</p>
        <ul>
          <li>Website Design & UI Styling</li>
          <li>Branded Social Media Assets</li>
          <li>Presentation Decks & Marketing Collateral</li>
          <li>Style Guides for Dev Teams</li>
        </ul>
        </div>
        <Footer />
        </div> 
      );
    };

export default Morebrand