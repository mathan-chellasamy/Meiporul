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

function Students() {
    return (
        <div>
            <div className='studentimage-container'>
                <img src={student} className='studentimage-container img-fluid' alt="student" />
            </div>

            <div className='d-flex justify-content-center align-items-center flex-column' style={{ background: "linear-gradient(90deg,#ddb892,#b08968)", height: "80vh" }}>
                <div>
                    <h1 className='Joining-form pb-4'>Join our Team</h1>
                </div>
                <form className='p-4 rounded forms' style={{ height: "450px", width: "400px",backgroundColor:"#ede0d4"}}>
                    <div>
                        <label className='form-label fields' htmlFor='Name'>Name</label>
                        <input type='text' className='form-control' placeholder='Enter your name' name='Name' id='Name' />
                    </div>
                    <div>
                        <label htmlFor='Qualify' className='form-label fields'>Qualification</label>
                        <input type='text' className='form-control' placeholder='Enter your Qualification' name='Qualification' id='Qualify' />
                    </div>
                    <div>
                        <label htmlFor='Resume' className='form-label fields'>Resume</label>
                        <input type='file' className='form-control' id='Resume' />
                    </div>
                    <div>
                        <label htmlFor='position' className='form-label fields'>Position</label>
                        <select name='position' id='position' className='form-control'>
                            <option >Select Position</option>
                            <option >Junior Software Developer-BE</option>
                            <option >Junior Software Developer-FE</option>
                            <option >Junior Devops Engineer</option>
                            <option >Digital Marketing AI/ML</option>
                        </select>
                    </div>
                    <div className='d-flex justify-content-center align-items-center pt-5'>
                        <button type='submit' className='btn btn-primary'>Submit</button>
                    </div>
                    <div className='d-flex justify-content-center align-items-center pt-3'>
                        <p ><Link to="/positions" className='text-decoration-none'>Back to visit Position</Link> </p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Students;