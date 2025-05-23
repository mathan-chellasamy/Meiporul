import React from 'react';

import ns from '../assets/ns.png';
import ss from '../assets/ss.png';
import ts from '../assets/ts.png';
import wb from '../assets/wb.png';
import dr from '../assets/dr.png';
import solution from '../assets/solution.png';
import './Solutions.css'
import Footer from './Footer';

function Solutions() {
    return (
        <div>
            <div className='image-container'>
                <img src={solution} className='solution' alt="solution" />

            </div>
            <h2>SOLUTIONS</h2>
            <div className='container'>
                <div className='grid'>
                    <img src={ns} className='ns' alt='ns' />
                    <div className='content'>
                        <h3>NETWORK SOLUTIONS</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='grid'>
                    <img src={ss} className='ss' alt='ss' />
                    <div className='content'>
                        <h3>SOFTWARE SOLUTIONS</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='grid'>
                    <img src={ts} className='ts' alt='ts' />
                    <div className='content'>
                        <h3>TESTING SOLUTIONS</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='grid'>
                    <img src={wb} className='wb' alt='wb' />
                    <div className='content'>
                        <h3>WEB DESIGNING</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='grid'>
                    <img src={dr} className='dr' alt='dr' />
                    <div className='content'>
                        <h3>DOMAIN REGISTRATION</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>
            </div>
            <a href="#" className="more">More about solutions →</a><br /><br />
            <Footer />
        </div>
    )
}

export default Solutions;