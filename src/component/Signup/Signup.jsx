import React, { useState } from 'react';
import '../../styles/LoginStyle/Login.css'
import {Link} from 'react-router-dom';
import axios from 'axios';

function Signup() {
  const [username, setusername] = useState('')
  const [email, setemail] = useState('')
  const [fullname, setfullname] = useState('')
  const [password, setpassword] = useState('')
  const handleSignup=(e)=>{
    e.preventDefault()
    const UserData=[username,email,fullname,password]
    axios.post('https://api.meiporul.in/user_auth/create',{UserData})
    .then(respose=>{
      console.log("your data",respose.data)
      alert(" New User created")
      setusername('')
      setemail('')
      setfullname('')
      setpassword('')
    })
    .catch(error=>{
      console.error("The error ",error)
    })

  }
  return (
    <>
      <div className='d-flex justify-content-center align-items-center' style={{ height: "90vh" }}>
        <form className='login-forms  rounded'onSubmit={handleSignup}>
          <div className=' text-center'>
            <h3>Signup</h3>
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-username'>Username</label>
            <input type='text' className='form-control' id="create-username" value={username} placeholder='Create Username' onChange={(e) => setusername(e.target.value)} required/>
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-fullname'>Fullname</label>
            <input type='text' className='form-control' id="create-fullname" value={fullname} placeholder='Enter Fullname'onChange={(e) => setfullname(e.target.value)} required/>
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-email'>Email</label>
            <input type='email' className='form-control' id="create-email" value={email} placeholder='Enter email' onChange={(e) => setemail(e.target.value)} required/>
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-password'>Password</label>
            <input type="password"className='form-control' id="create-password" value={password} placeholder='Enter password' onChange={(e) => setpassword(e.target.value)} required/>
          </div>
          <div className='d-flex justify-content-center align-items-center' style={{height:"10vh"}}>
            <button type='submit' className='btn rounded-pill btn-success'>Confirm</button>
          </div>
          <div className='d-flex justify-content-center align-items-center'>
            <Link to="/login" className='text-decoration-none Login Signup-label'>Login</Link>
          </div>
        </form>
      </div>
    </>
  )
}

export default Signup;