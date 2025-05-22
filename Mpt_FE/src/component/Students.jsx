import React from 'react';
import photo from '../assets/photo.jpeg';
import student from '../assets/student.png';
import dr from '../assets/dr.png';
import './Students.css';
import Footer from './Footer';
function Students() {
    return (
        <div>
            <div className='image-container'>
                <img src={student} className='student' alt="student" />

            </div>
            <h2>STUDENT</h2>
            <div className='container'>
                <div className='grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='content'>
                        <h3>NAME</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='content'>
                        <h3>NAME</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='content'>
                        <h3>NAME</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='content'>
                        <h3>NAME</h3>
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
            </div><br /><br />
            <Footer />
        </div>
    )
}

export default Students;