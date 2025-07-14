// import React from 'react';
// import photo from '../../assets/photo.jpeg';
// import student from '../../assets/interns.jpg';
// import dr from '../../assets/dr.png';
// import '../../styles/Internstyle/Interns.css';
// import Footer from '../../utils/Footer/Footer';
// function Students() {
//     return (
//         <div>
//             <div className='studentimage-container'>
//                 <img src={student} className='studentimage-container' alt="student" />

//             </div>

//             <h2>INTERNS</h2>
//             <div className='studentfull-container'>
//             <div className='student-container'>
//                 <div className='student-grid'>
//                     <img src={photo} className='photo' alt='photo' />
//                     <div className='student-content'>
//                         <h3>NAME</h3>
//                         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
//                     </div>
//                 </div>

//                 <div className='student-grid'>
//                     <img src={photo} className='photo' alt='photo' />
//                     <div className='student-content'>
//                         <h3>NAME</h3>
//                         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
//                     </div>
//                 </div>

//                 <div className='student-grid'>
//                     <img src={photo} className='photo' alt='photo' />
//                     <div className='student-content'>
//                         <h3>NAME</h3>
//                         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
//                     </div>
//                 </div>

//                 <div className='student-grid'>
//                     <img src={photo} className='photo' alt='photo' />
//                     <div className='student-content'>
//                         <h3>NAME</h3>
//                         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
//                     </div>
//                 </div>

//                 <div className='student-grid'>
//                     <img src={photo} className='photo' alt='photo' />
//                     <div className='student-content'>
//                         <h3>NAME</h3>
//                         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere accusamus totam, amet rerum dolorem repellat quia temporibus exercitationem consequuntur provident.</p>
//                     </div>
//                 </div>
//             </div>
//             </div><br /><br />
//             <Footer />
//         </div>
//     )
// }

// export default Students;
import React from 'react'
import student from '../../assets/interns.jpg';
import 'bootstrap/dist/css/bootstrap.min.css'
import '../../styles/Internstyle/Interns.css';

import { Link } from 'react-router-dom';
import Footer from '../../utils/Footer/Footer';

function Students() {

    return (
        <div>
            <div className='studentimage-container'>
                <img src={student} className='studentimage-container img-fluid' alt="student" />
            </div>
            <div>
                <h2>Why Join with Us ?</h2>
            </div>
            <div className='container-fluid'>
                <div className='row'>
                    <div className='col-12 col-md-6 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card'>
                            <p className='card-body'>
                                <span className='intern-label text-center' style={{ display: "block" }}> Encouraging Skills at Home <br /></span>Apply to Be a Remote Intern at Meiporul Sample Content: Have you studied computer science and are a housewife? Are you interested in getting back into the IT industry from the comfort of your own home? A platform for local talent like you is being built by Tenkasi-based Meiporul Technologies.  Women who wish to resume or advance their IT careers can take advantage of our flexible internship programs.
                            </p>
                        </div>

                    </div>
                    <div className='col-12 col-md-6 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card '>
                            <p className='card-body'>
                                <span className='intern-label text-center' style={{ display: "block" }}>Applying Individuals?<br /></span>  Include a basic list such as Housewives who have degrees or certificates in computer science or similar disciplines Knowledge with HTML/CSS, SQL, Python, and other basic programming languages Two to four hours a day of willingness to learn and add access to the internet and a home computer.
                            </p>

                        </div>
                    </div>
                    <div className='col-12 col-md-6 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card'>
                            <p className='card-body'>
                                <span className='intern-label text-center' style={{ display: "block" }}>What Makes Us Join?<br /></span> Discuss advantages such as Work schedule flexibility Experience working on actual projects One-on-one assistance with mentoring An internship certificate and the chance to work on projects full-time or for pay Participate in actual Tenkasi client-based initiatives.
                            </p>
                        </div>

                    </div>
                    <div className='col-12 col-md-6 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card'>
                            <p className='card-body'>
                                <span className='intern-label text-center' style={{ display: "block" }}>What You'll Discover Provide exemplary positions or educational pathways <br /></span> HTML/CSS/React web development PHP, FastAPI, and PostgreSQL backend development (API testing using Pytest, Selenium, and Postman) Flutter Mobile App Development DevOps Fundamentals (Deployment, Git, and Docker).
                            </p>

                        </div>
                    </div>
                    <div className='col-12 col-md-12 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card'>
                            <div className='card-body'>
                                <h5 className='intern-label text-center'>Instructions for Applying Streamline it:</h5>
                                <ul className='intern-list'>
                                    <li>Complete the form.</li>
                                    <li>Engage in a brief virtual interview.</li>
                                    <li>Get a project and mentor started.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
            <div className='container-fluid' style={{ padding: "50px" }}>
                <h2>CHOOSE YOUR INTERN TYPE</h2>
                <div className='row'>
                    <div className='col-12 col-md-4 col-lg-4 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card' style={{ minHeight: "150px" }}>
                            <span className='card-header text-center'>Fresher</span>
                            <div className='card-body'>To know briefly about the description for you please click below to know more</div>
                            <div className='d-flex justify-content-center align-items-center mb-3'>
                                <Link to="/freshers" className='btn btn-success'>I'm interested</Link>
                            </div>
                        </div>

                    </div>
                    <div className='col-12 col-md-4 col-lg-4 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card' style={{ minHeight: "150px" }}>
                            <span className='card-header text-center'>Non-IT</span>
                            <div className='card-body'>To know briefly about the description for you please click below to know more</div>
                            <div className='d-flex justify-content-center align-items-center mb-3'>
                                <Link to="/nonit" className='btn btn-success'>I'm interested</Link>
                            </div>
                        </div>

                    </div>
                    <div className='col-12 col-md-4 col-lg-4 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card' style={{ minHeight: "150px" }}>
                            <span className='card-header text-center'>House-Wives (IT)</span>
                            <div className='card-body'>To know briefly about the description for you please click below to know more</div>
                            <div className='d-flex justify-content-center align-items-center mb-3'>
                                <Link to="/housewives" className='btn btn-success'>I'm interested</Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Students;