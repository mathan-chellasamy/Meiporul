import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/ForgotpasswordStyle/ForgotPassword.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import forgotpassBackground from '../../assets/LoginSignup.jpg';
function Forgotpassword() {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const [Modalmessage, setModalmessage] = useState('')
  const [Modalmodel, setModalmodel] = useState('')
  const navigate=useNavigate();
  const handleForgot = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    axios
      .get('https://api.meiporul.in/user_auth/email/available', {
        params: { email: trimmedEmail },
      })
      .then((response) => {

        const status = response.data?.detail?.status;
        const message = response.data?.detail?.message;

        if (status === 'success') {
          setModalmessage('Email not Registered Please Sign up')
          setModalmodel(true)
        } else if (status === 'error' && message === 'Email is already registered') {
          const ResetUsers = { email: trimmedEmail, password: password };
          axios
            .post('https://api.meiporul.in/user_auth/set-password', ResetUsers)
            .then(() => {
              setModalmessage("Password Updated successfully,Please login")
              setModalmodel(true)
              setemail('');
              setpassword('');
            })
            .catch((error) => {
              console.error('Password reset failed:', error);
              alert('Something went wrong while resetting the password.');
            });
        } else {
          console.log('Unexpected response structure:', response.data);
          alert('Unexpected server response.');
        }
      })
      .catch((error) => {
        console.log('The error is', error);
        alert('Failed to check email availability.');
      });
  };

  return (
    <div   style={{
                paddingTop: "80px",
                backgroundImage: `url(${forgotpassBackground})`,
                backgroundAttachment: "fixed",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                height:"100vh",
            }} className='Login-background'>
    <div style={{ height: '100vh' }} className="d-flex justify-content-center align-items-center">
      <form
        className="d-flex flex-column border forgotpassword-form"
        style={{ height: '300px', width: '600px' }}
        onSubmit={handleForgot}
      >
        <div className="my-3">
          <label className="form-label forgotpassword-label" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setemail(e.target.value)}
            className="form-control"
            id="email"
            value={email}
            required
          />
        </div>
        <div className="my-3">
          <label className="form-label forgotpassword-label" htmlFor="password">
            Enter new password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            onChange={(e) => setpassword(e.target.value)}
            placeholder="Enter password"
            value={password}
            required
          />
        </div>
        <div className="d-flex justify-content-center align-items-center my-3">
          <button className="btn btn-success">Confirm</button>
        </div>
      </form>
      {Modalmodel && (
        <div className='modal fade show d-block' tabIndex="-1">
          <div className='modal-dialog'>
              <div className='modal-content'>
                  <div className='modal-header'>
                     <h4 className='modal-title'></h4>
                     <button className='btn-close' onClick={()=>{setModalmodel(false);if(Modalmessage==="Email not Registered Please Sign up"){navigate('/Signup')}else if(Modalmessage==='Password Updated successfully,Please login'){navigate('/login')}}}></button>
                  </div>
                  <div className='modal-body'> 
                      <p>{Modalmessage}</p>
                  </div>
                  <div className='modal-footer'>
                    <button className='btn btn-danger'onClick={()=>{setModalmodel(false);if(Modalmessage==="Email not Registered Please Sign up"){navigate('/Signup')}else if(Modalmessage==='Password Updated successfully,Please login'){navigate('/login')}}}>Close</button>
                  </div>
              </div>
          </div>
        </div>
      )}


    </div>
    </div>

  );
}

export default Forgotpassword;

