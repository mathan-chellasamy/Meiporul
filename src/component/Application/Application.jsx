import React from 'react'
import student from '../../assets/interns.jpg';
import 'bootstrap/dist/css/bootstrap.min.css'
import '../../styles/Internstyle/Interns.css';

import { Link } from 'react-router-dom';
import Footer from '../../utils/Footer/Footer';

function Application() {
    return (
        <div style={{paddingTop:"60px",paddingBottom:"40px"}}>
            <div>
                <h2>Join our Team</h2>
            </div >
            <div className='d-flex justify-content-center align-items-center p-3'>
                <form className="border intern-forms rounded" style={{ height: "70vh", width: "450px" }}>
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
                        <Link to="/positions" className='btn' style={{ backgroundColor: "#57cc99" }}>View Positions</Link>

                    </div>
                </form>
            </div>
            <Footer />
        </div>
    )
}

export default Application