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
                <h2>Why Join Us</h2>
            </div>
            <div className='container-fluid'>
                <div className='row'>
                    <div className='col-12 col-md-6 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card'>
                            <p className='card-body'>
                                <span className='intern-label'> Encouraging Skills at Home</span>Apply to Be a Remote Intern at Meiporul Sample Content: Have you studied computer science and are a housewife? Are you interested in getting back into the IT industry from the comfort of your own home? A platform for local talent like you is being built by Tenkasi-based Meiporul Technologies.  Women who wish to resume or advance their IT careers can take advantage of our flexible internship programs.
                            </p>
                        </div>

                    </div>
                    <div className='col-12 col-md-6 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card '>
                            <p className='card-body'>
                               <span className='intern-label'>Applying Individuals?</span>  Include a basic list such as Housewives who have degrees or certificates in computer science or similar disciplines Knowledge with HTML/CSS, SQL, Python, and other basic programming languages Two to four hours a day of willingness to learn and add access to the internet and a home computer.
                            </p>

                        </div>
                    </div>
                    <div className='col-12 col-md-6 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card'>
                            <p className='card-body'>
                               <span className='intern-label'>What Makes Us Join?</span> Discuss advantages such as Work schedule flexibility Experience working on actual projects One-on-one assistance with mentoring An internship certificate and the chance to work on projects full-time or for pay Participate in actual Tenkasi client-based initiatives. 
                            </p>
                        </div>

                    </div>
                    <div className='col-12 col-md-6 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card'>
                            <p className='card-body'>
                               <span className='intern-label'>What You'll Discover Provide exemplary positions or educational pathways:</span> HTML/CSS/React web development PHP, FastAPI, and PostgreSQL backend development (API testing using Pytest, Selenium, and Postman) Flutter Mobile App Development DevOps Fundamentals (Deployment, Git, and Docker).
                            </p>

                        </div>
                    </div>
                    <div className='col-12 col-md-12 d-flex pt-sm-2 p-3'>
                        <div className='card w-100 intern-card'>
                            <p className='card-body'>
                                <span className='intern-label'> Instructions for Applying Streamline it:</span> Complete the form. Engage in a brief virtual interview. Get a project and mentor started.
                            </p>

                        </div>
                    </div>
                </div>

            </div>
            <div>
                <h2>Join our Team</h2>
            </div >
            <div className='d-flex justify-content-center align-items-center p-3'>
                <form className="border intern-forms rounded" style={{ height: "65vh", width: "450px" }}>
                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='name' >Name</label>
                        <input type='text' id='name' className='form-control' placeholder='Enter Your name' />
                    </div>
                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='email' >Email</label>
                        <input type='email' id='email' className='form-control' placeholder='Enter Your email' />
                    </div>
                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='resume' >Resume</label>
                        <input type='file' id='resume' className='form-control' placeholder='Drop your resume' />
                    </div>
                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='role'>Preferred Role</label>
                        <select className='form-control'>

                            <option>Select role</option>
                            <option>Junior Frontent Developer-FE</option>
                            <option>Junior Backend Developer-BE</option>
                            <option>Devops Engineer</option>
                            <option>App Developer</option>
                            <option>Digital Marketing AI/ML</option>
                        </select>
                    </div>
                    <div className='p-2 d-flex justify-content-center align-items-center'>
                        <button type='submit' className='btn btn-success'>Submit</button>
                        
                    </div>
                      <div className='p-2 d-flex justify-content-center align-items-center'>
                        <Link to="/positions" className='btn' style={{backgroundColor:"#57cc99"}}>View Positions</Link>
                        
                    </div>
                </form>
            </div>
        <Footer/>
        </div>
    )
}

export default Students;