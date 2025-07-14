import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/LoginStyle/Login.css'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/Context';
import loginBackground from '../../assets/LoginSignup.jpg';
function Login() {
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const { user, setUser } = useAuth()
    const [Modalmessage, setModalmessage] = useState('')
    const [Modalmodel, setModalmodel] = useState(false)
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('https://api.meiporul.in/user_auth/login', { email: email, password: password })

            .then(response => {
                console.log('Posted credentials', response.data)
                const userId = response.data.detail.data.user_id;
                localStorage.setItem('userId', userId)
                console.log("userId saved  localStorage:", userId);
                setUser(response.data)

                setModalmessage("Welcome to Meiporul technologies ");
                setModalmodel(true);
                setemail('')
                setpassword('')



            })
            .catch(error => {
                if (error.response) {
                    const status = error.response.status;
                    const message = error.response.data?.detail || "Something went wrong";

                    if (status === 401 || message.toLowerCase().includes("invalid")) {
                        setModalmessage("Invalid email or password")
                        setModalmodel(true)
                        setErrorMessage("Invalid email or password");
                    } else if (status === 500) {
                        setErrorMessage("Server error. Please try again later.");
                    } else {
                        setErrorMessage(message);
                    }
                } else {
                    setErrorMessage("Network error. Please check your connection.");
                }
            });

    };


    return (
        <div style={{
            paddingTop: "80px",
            backgroundImage: `url(${loginBackground})`,
            backgroundAttachment: "fixed",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            height:"100vh",
        }} className='Login-background'>

            <div className='d-flex justify-content-center align-items-center' style={{ height: "80vh" }} >
                <form className='login-forms d-flex   flex-column rounded' style={{ height: "400px", width: "450px" }} onSubmit={handleSubmit}>
                    <div className=''>
                        <label className='form-label login-label' value={email} htmlFor='email'>Email</label>
                        <input type='email' onChange={(e) => setemail(e.target.value)} id='email' value={email} className='form-control' placeholder='Enter your email' required />
                    </div>
                    <div className=''>
                        <label className='form-label login-label' htmlFor='password' >Password</label>
                        <input type='password' onChange={(e) => setpassword(e.target.value)} id='password' value={password} className='form-control' placeholder='Enter your password' required />
                    </div>
                    {/* <div className='row align-items-center my-4'>
                        <div className='col-6'>
                            <p className='mb-0' style={{ fontSize: '14px' }}>
                                Don't have an account? <Link to="/Signup" className='login-label'>Create New</Link>
                            </p>
                        </div>
                        <div className='col-6 '>
                            <p className='mb-0 d-flex justify-content-end' style={{ fontSize: '14px' }}>
                                <Link to="/forgotpassword" className='login-label'>Forgot Password?</Link>
                            </p>
                        </div>
                    </div> */}


                    <div className='d-flex justify-content-center align-items-center my-4'>
                        <button type='submit' className='btn btn-success'>Log In</button>

                    </div>
                    <div>
                        Don't have an account <Link to="/Signup" className='login-label'>Create New</Link>

                    </div>
                    <div><Link to="/forgotpassword" className='login-label'>Forgot Password?</Link></div>
                </form>
                {Modalmodel && (
                    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    {/* <h5 className="modal-title">User Login</h5> */}
                                    <button type="button" className="btn-close" onClick={() => { setModalmodel(false), navigate('/') }}></button>
                                </div>
                                <div className="modal-body">
                                    <p>{Modalmessage}</p>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-success" onClick={() => { setModalmodel(false), navigate('/') }}>Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>

        </div>
    )
}

export default Login;