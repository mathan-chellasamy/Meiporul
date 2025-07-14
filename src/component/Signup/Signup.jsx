import React, { useState } from 'react';
import '../../styles/LoginStyle/Login.css'
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Signupback from '../../assets/LoginSignup.jpg';
function Signup() {
  const [username, setusername] = useState('')
  const [full_name, setfull_name] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  const [Modalmessage, setModalmessage] = useState('')
  const [Modalmodel, setModalmodel] = useState(false)
  const navigate = useNavigate();
  const handleSignup = (e) => {
    e.preventDefault()
    const Officialusername = username.trim()
    axios.get('https://api.meiporul.in/user_auth/username/available', { params: { username: Officialusername }, })
      .then(response => {
        const status = response.data?.detail?.status;
        const message = response.data?.detail?.message;
        if (status === 'success') {

          const UserData = { username: username, full_name: full_name, email: email, password: password, }

          axios.post('https://api.meiporul.in/user_auth/create', UserData)
            .then(response => {
              console.log("your data", response.data)
              // const verifiedemail = email


              // axios.post('https://api.meiporul.in/user_auth/email-verification', { email: verifiedemail })
              //   .then(response => {
              //     const verifiedstatus = response.data?.detail?.status_code;
              //     const verifiedmessage = response.data?.detail?.message;
              //     if (verifiedstatus === "200" && verifiedmessage === "Email has been queued for sending") {
              //       setModalmessage("Email Verification")
              //       setModalmodel(true)

              //     } else {

              //       setModalmessage("Email verification failed")
              //       setModalmodel(true);
              //     }
              setModalmessage("Welcome to Meiporul technologies")
              setModalmodel(true)
              setusername('')
              setfull_name('')
              setemail('')
              setpassword('')

            })
            // .catch(error => {
            //   console.error("Email verification error:", error);
            //   setModalmessage("Email verification failed. Please try again.");
            //   setModalmodel(true)

            // });




            .catch(error => {
              console.error("The error ", error);


              setModalmessage("Signup failed. Email may already be in use.");
              setModalmodel(true);
            });

        } else if (status === 'error' && message === "Username is already taken") {
          setModalmessage("Username already in use, Try unique username or Please login")
          setModalmodel(true)
        }
      })
      .catch(error => {
        console.error("Username check error:", error);
        setModalmessage("Unable to check username. Please try again.");
        setModalmodel(true);
      });


  }
  return (
    <div    style={{
                
                backgroundImage: `url(${Signupback})`,
                backgroundAttachment: "fixed",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height:"100vh",
            }} className='Login-background'>
      <div className='d-flex justify-content-center align-items-center' style={{ height: "90vh", paddingTop: "150px" }}>
        <form className='login-forms  rounded' onSubmit={handleSignup}>
          <div className=' text-center'>
            <h3>Signup</h3>
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-username'>Username</label>
            <input type='text' className='form-control' id="create-username" value={username} placeholder='Create Username' onChange={(e) => setusername(e.target.value)} required />
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-fullname'>Fullname</label>
            <input type='text' className='form-control' id="create-fullname" value={full_name} placeholder='Enter Fullname' onChange={(e) => setfull_name(e.target.value)} required />
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-email'>Email</label>
            <input type='email' className='form-control' id="create-email" value={email} placeholder='Enter email' onChange={(e) => setemail(e.target.value)} required />
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-password'>Password</label>
            <input type="password" className='form-control' id="create-password" value={password} placeholder='Enter password' onChange={(e) => setpassword(e.target.value)} required />
          </div>
          <div className='d-flex justify-content-center align-items-center' style={{ height: "10vh" }}>
            <button type='submit' className='btn rounded-pill btn-success'>Signup</button>
          </div>
          <div className='d-flex justify-content-center align-items-center position-relative mt-2'>
            <p className='position-absolute start-0 ' style={{whiteSpace:"nowrap"}}>Already have an account  <Link to="/login" className='text-decoration-none Login Signup-label'>Login</Link></p>
          </div>
        </form>
      </div>
      {Modalmodel && (
        <div className='modal fade show d-block' tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className='modal-header'>

                {/* <h3 className='modal-title'>New User</h3> */}
                <button className='btn-close' onClick={() => { setModalmodel(false); navigate('/login'); }}></button>


              </div>
              <div className='modal-body'>
                <p className=''>{Modalmessage}</p>
              </div>
              <div className='modal-footer'>
                <button className='btn btn-success' onClick={() => { setModalmodel(false); navigate('/login'); }} >Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default Signup;