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

            <div className='d-flex justify-content-center align-items-center flex-column' style={{ background: "linear-gradient(90deg,#ddb892,#b08968)", height: "90vh" }}>
                <div>
                    <h1 className='Joining-form pb-4'>Join our Team</h1>
                </div>
               <form className='p-4 rounded forms w-100' style={{ maxWidth: "400px", backgroundColor: "#ede0d4" }}>

                    <div className='mb-3'>
                        <label className='form-label fields mt-3' htmlFor='Name'>Name</label>
                        <input type='text' className='form-control' placeholder='Enter your name' name='Name' id='Name' />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='Qualify' className='form-label fields mt-3'>Qualification</label>
                        <input type='text' className='form-control' placeholder='Enter your Qualification' name='Qualification' id='Qualify' />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='Resume' className='form-label fields mt-3'>Resume</label>
                        <input type='file' className='form-control' id='Resume' />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='position' className='form-label fields mt-3'>Position</label>
                        <select name='position' id='position' className='form-control'>
                            <option >Select Position</option>
                            <option >Junior Software Developer-BE</option>
                            <option >Junior Software Developer-FE</option>
                            <option >Junior Devops Engineer</option>
                            <option >Digital Marketing AI/ML</option>
                        </select>
                    </div>
                    <div className='d-flex justify-content-center align-items-center pt-3 '>
                        <button type='submit' className='btn btn-primary'>Submit</button>
                    </div>
                    <div className='d-flex justify-content-center align-items-center pt-5 text-sm-primary'>
                        <Link to="/positions" className='text-decoration-none btn text-white' style={{backgroundColor:"#00a896"}}>Back to visit Position</Link> 
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Students;