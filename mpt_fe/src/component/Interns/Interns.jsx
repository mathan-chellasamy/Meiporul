import React from 'react';
import photo from '../../assets/photo.jpeg';
import student from '../../assets/interns.jpg';
import dr from '../../assets/dr.png';
import '../../styles/Internstyle/Interns.css';
import Footer from '../../utils/Footer/Footer';
function Students() {
    return (
        <div>
            <div className='studentimage-container'>
                <img src={student} className='studentimage-container' alt="student" />

            </div>
            
            <h2>INTERNS</h2>
            <div className='studentfull-container'>
            <div className='student-container'>
                <div className='student-grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='student-content'>
                        <h3>NAME</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='student-grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='student-content'>
                        <h3>NAME</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='student-grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='student-content'>
                        <h3>NAME</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='student-grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='student-content'>
                        <h3>NAME</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>

                <div className='student-grid'>
                    <img src={photo} className='photo' alt='photo' />
                    <div className='student-content'>
                        <h3>NAME</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
                    </div>
                </div>
            </div>
            </div><br /><br />
            <Footer />
        </div>
    )
}

export default Students;