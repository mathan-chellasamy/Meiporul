import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/LoginStyle/Login.css'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/Context';

function Login() {
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const {user,setUser} = useAuth()
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('https://api.meiporul.in/user_auth/login', { email: email, password: password })
            .then(response => {
                console.log('Posted credentials')
                setUser(null)
                alert(`${email} is loged`)
                setemail('')
                setpassword('')
                navigate('/')
            })
            .catch(error => {
                console.error('The error is', error)
            })
    };


    return (
        <>
            <div className='d-flex justify-content-center align-items-center m-5' style={{ height: "85vh" }} >
                <form className='login-forms d-flex justify-content-center align-items-center flex-column' style={{ height: "400px", width: "450px" }} onClick={handleSubmit}>
                    <div className='m-3'>
                        <label className='form-label login-label' value={email} htmlFor='email'>Email</label>
                        <input type='email' onChange={(e) => setemail(e.target.value)} id='email' value={email} className='form-control' placeholder='Enter your email' />
                    </div>
                    <div className='m-3'>
                        <label className='form-label login-label' htmlFor='password' >Password</label>
                        <input type='password' onChange={(e) => setpassword(e.target.value)} id='password' value={password} className='form-control' placeholder='Enter your password' />
                    </div>
                    <div className='m-3 '>
                        <span className=''>Don't have a account ? </span><Link to="/signup" className='login-label'>Create new</Link>
                    </div>
                    <div className='login-buttons'>
                        <button type='submit' className='btn btn-success'>Login</button>

                    </div>
                    <div className='d-flex align-items-center justify-content-center'>
                        <Link to="/home" className='mt-2 login-label'>home</Link>
                    </div>



                </form>
            </div>

        </>
    )
}

export default Login;