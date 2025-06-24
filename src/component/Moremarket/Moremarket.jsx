import React from 'react'
import marketing from '../../assets/Moremarketing.png'; 
import '../../styles/Moremarketing/Moremarketing.css'; 

function Moremarket() {
    return (
        <div>
            <div className="marketing-image">
                    <img src={marketing} className='market-img' alt="Marketing" />
                </div> 

                <div className="market-content">
                    <h3>More above Marketing</h3>
                    <p>We create smart, goal-oriented marketing strategies aligned with your product, audience, and growth stage.</p>
                    <p>We market through</p>
                    <ul>
                        <li>Google Ads & YouTube</li>
                        <li>LinkedIn & Twitter Ads</li>
                        <li>----------</li>
                    </ul>
                </div>

        
        </div> 
    ); 
}; 

export default Moremarket;