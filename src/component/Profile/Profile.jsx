import {useState,useEffect,React} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/ProfileStyle/ProfileStyle.css';
import axios from 'axios';
function Profile() {
   
    return (
        <div className='d-flex justify-content-center align-items-center container-fluid' style={{ height: "100vh" }}>
            <div className='profile-form text-center rounded row ' style={{height:"550px",width:'500px'}}>
                <div className='col-12 col-md-12 col-lg-12' >
                    <FontAwesomeIcon icon={faUser} size="6x" className='profile-userlogo my-3' />
                </div>
                <div>
                    
                </div>
                
            </div>

        </div>
    );
}

export default Profile;
