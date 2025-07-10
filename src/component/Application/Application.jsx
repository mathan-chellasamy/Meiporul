import React, { useRef, useState } from 'react'
import student from '../../assets/interns.jpg';
import 'bootstrap/dist/css/bootstrap.min.css'
import '../../styles/Internstyle/Interns.css';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../../utils/Footer/Footer';
const formatDateUTC = () => {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, '0');
    return `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())} ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}`;
};


function Application() {
    const [name, setname] = useState('');
    const [qualification, setqualification] = useState('')
    const [position, setposition] = useState('')
    const [resume, setresume] = useState(null)
    const [date, setdate] = useState(formatDateUTC());
    const fileInputref = useRef(); 
    const [Modalmessage, setModalmessage] = useState('')
    const [Modalmodel, setModalmodel] = useState('')
    const navigate = useNavigate()

    const handleIntern = (e) => {
        e.preventDefault()
        const formData = new FormData();
        formData.append('name', name);
        formData.append('qualification', qualification);
        formData.append('position', position);
        formData.append('resume', resume);
        formData.append('date', date);
        axios.post('https://api.meiporul.in/user_auth/internInformation/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
            .then(response => {
                setModalmessage("Thank you for applying , We will contact you soon")
                setModalmodel(true)
                console.log("The Details",response.data)
                setname('')
                setqualification('')
                setposition('')
                setresume(null)
                setdate(formatDateUTC());
                fileInputref.current.value = null;
            })
            .catch(error => {
                console.error("Submission Error:", error);
                alert("Something went wrong. Please try again.");
            });

    }
    return (
        <div style={{ paddingTop: "60px" }}>
            <div>
                <h2>Join our Team</h2>
            </div >
            <div className='d-flex justify-content-center align-items-center p-3'>
                <form className="border intern-forms rounded " style={{ height: "80vh", width: "450px", marginBottom: "100px" }} onSubmit={handleIntern}>
                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='name' >Name</label>
                        <input type='text' id='name' className='form-control' placeholder='Enter Your name' value={name} onChange={(e) => { setname(e.target.value) }} required />
                    </div>
                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='Qualify' >Qualification</label>
                        <input type='text' id='Qualify' className='form-control' placeholder='Enter your Qualification' value={qualification} onChange={(e) => { setqualification(e.target.value) }} required />
                    </div>

                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='resume' >Resume</label>
                        <input type='file' id='resume' className='form-control' placeholder='Drop your resume' accept=".pdf,.doc,.docx" ref={fileInputref} onChange={(e) => { setresume(e.target.files[0]) }} required />
                    </div>

                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='job-role' >Role</label>
                        <input type='text' id='job-role' className='form-control' placeholder='Enter Job Role' value={position} onChange={(e) => { setposition(e.target.value) }} required />
                    </div>
                    <div className='p-2'>
                        <label className='form-label intern-label' htmlFor='date' >Date & Time</label>
                        <input type='text' id='date' className='form-control' placeholder='Enter date and time(UTC)' value={date} readOnly />
                    </div>
                    <div className='p-2 d-flex justify-content-center align-items-center'>
                        <button type='submit' className='btn btn-success'>Submit</button>

                    </div>
                    <div className='p-2 d-flex justify-content-center align-items-center'>
                        <Link to="/positions" className='btn' style={{ backgroundColor: "#57cc99" }}>View Positions</Link>

                    </div>
                </form>

            </div>
            {Modalmodel && (
                <div className='modal fade show d-block' tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className='modal-dialog'>
                        <div className='modal-content'>
                            <div className='modal-header'>
                                <h3 className='modal-title'>Intern Submission</h3>
                                <button className='btn-close' onClick={() => { setModalmodel(false), navigate('/') }}></button>
                            </div>
                            <div className='modal-body'>
                                <p>{Modalmessage}</p>
                            </div>
                            <div className='modal-footer'>
                                <button className='btn btn-primary' onClick={()=>{setModalmodel(false),navigate('/')}}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <Footer />
        </div>
    )
}

export default Application