import React from 'react';
import career from '../assets/career.jpg';
import './Careers.css'
import Footer from './Footer';
function Careers() {
    return (
        <div>
            <div className='image-container'>
                <img src={career} className='career' alt="career" />

            </div>
            <div className='container'>
                <h2>CAREERS</h2>

                <p><strong>MEIPORUL TECHNOLOGIES</strong> many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don’t look even slightly believable. If you are going to use a passage of Lorem Ipsum...</p>

                <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout...</p>

                <p>making it the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition...</p>

                <p>you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat...</p>

                <p>making it the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures...</p>


                <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout...</p>

                <p>making it the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition...</p>

                <p>you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat...</p>

                <p>making it the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures...</p>

                <h2>CURRENT OPENINGS</h2>
            </div><br /><br />
            <Footer />
        </div>
    )
}

export default Careers;