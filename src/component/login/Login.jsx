import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/LoginStyle/Login.css'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { FcGoogle } from 'react-icons/fc';
function Login() {
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('https://api.meiporul.in/user_auth/login', { email: email, password: password })
            .then(response => {
                console.log('Posted credentials')
                alert(`${email} is loged`)
                setemail('')
                setpassword('')
                navigate('/')
            })
            .catch(error => {
                console.error('The error is', error)
            })
    };
    const login = useGoogleLogin({
        onSuccess: tokenResponse => {
            console.log('Google login success:', tokenResponse);
            // You can send tokenResponse.access_token to backend
            navigate('/dashboard')
        },
        onError: () => {
            console.log('Google login failed');
        }
    });

    return (
        <>
            <div className='d-flex justify-content-center align-items-center' style={{ height: "100vh" }}>
                <form className='form1 forms rounded' onSubmit={handleSubmit} style={{ height: "65vh" }}>
                    <div>
                        <h3 className='Login'>Login</h3>
                    </div>
                    <div>
                        <label className='form-label Login' htmlFor='email'>Email</label>
                        <input type="email" id="email" className='form-control mb-5 fields' placeholder='Enter Email' value={email} onChange={(e) => setemail(e.target.value)} style={{ width: "350px" }} required />
                    </div>
                    <div>
                        <label className='form-label Login' htmlFor='password'>Password</label>
                        <input type="password" id="password" className='form-control fields' placeholder='Enter password' value={password} onChange={(e) => setpassword(e.target.value)} style={{ width: "350px" }} required />
                    </div>
                    <div className='d-flex justify-content-center align-items-center position-relative' style={{ height: "20vh", width: "350px" }}>
                        <button type="submit" className='btn Login-button position-absolute start-0 mt-3 rounded-pill'>Login</button>
                        {/* <a href="/Forgotpassword" className='position-absolute end-0 Login text-decoration-none mt-3'>Forgot password?</a> */}
                    </div>
                    <div className='d-flex justify-content-center align-items-center  position-relative' style={{ height: "15vh", width: "350px" }}>
                        <p className='position-absolute start-0 mt-3'>Dont't have an account? <Link to="/signup" className='text-decoration-none Login'>Create New</Link> </p>
                    </div>
                    <div className="d-flex align-items-center my-3" style={{ width: '100%' }}>
                        <hr style={{ flex: 1, height: '1px', backgroundColor: 'black', border: 'none' }} />
                        <p className="mx-3 mb-0 Login">or Login with</p>
                        <hr style={{ flex: 1, height: '1px', backgroundColor: 'black', border: 'none' }} />
                    </div>

                    <div className='d-flex justify-content-center mt-1'>

                        <button
                            type="button"
                            onClick={() => login()}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '0',
                            }}
                            title="Sign in with Google"
                        >
                            <FcGoogle size={32} />
                        </button>

                    </div>




                </form>
            </div>

        </>
    )
}

export default Login;