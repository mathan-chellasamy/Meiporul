import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, Route } from 'react-router-dom';
import Footer from '../../utils/Footer/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import '../../styles/PositionStyle/PositionStyle.css'; 
function Positions() {
  const jobData = [{ Position: "Junior Software Developer-BE", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3", route: "/jobdescbe" }
    , { Position: "Junior Software Developer-FE", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3", route: "/jobdescfe" }
    , { Position: "Junior Devops Engineer", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3", route: "/jobdescdevops" }
    , { Position: "Digital Marketing AI/ML", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3", route: "/jobdescdigi" }
    , { Position: "Mobile App developer", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3", route: "/jobdescmobile" }]
  return (
    <div style={{  height: "100vh" }}>
      <div className='d-none d-md-block container' style={{ paddingTop: "100px" }}>
        <table className='table table-hover table-bordered'>
          <thead className='table-success'>
            <tr>
              <th>Position</th>
              <th>Location</th>
              <th>Posting_Date</th>
              <th>Experience</th>
              <th>No. of Openings</th>
              <th>Apply</th>
            </tr>
          </thead>
          <tbody>

            {jobData.map((job, idx) => (
              <tr key={idx}>
                <td>{job.Position}</td>
                <td>{job.Location}</td>
                <td>{job.Posting_Date}</td>
                <td>{job.Experience}</td>
                <td>{job.Vacancies}</td>
                <td>
                  <div>
                    <Link to={job.route} className="btn btn-success">Job description</Link>
                  </div>
                </td>
              </tr>

            ))}


          </tbody>
        </table>
        <div className='d-flex justify-content-center align-items-center'>
          <Link to="/careers" className='btn btn-success'>Back to Careers</Link>
        </div>
        {/* <div className='d-flex justify-content-center align-items-center flex-column m-4 p-4 rounded drop-resume' style={{ backgroundColor: "#ffffff"}}>
          <p style={{ color:"#0a844bff" }}>Drop Your Resume to our mail</p>
          <button className='btn btn-success'><a href="mailto:techmeiporul@gmail.com" style={{ textDecoration: "none",color:"#ffffff" }}> <FontAwesomeIcon icon={faEnvelope} /> techmeiporul@gmail.com</a></button>
        </div> */}
        <div className='d-flex justify-content-center align-items-center flex-column card m-3 p-5' style={{ backgroundColor:'#198754', fontSize: "20px" }}>
          <p className="text-center drop-resume" style={{ color: "#ffffff" }}>Drop Your Resume here</p>
           <a href="mailto:techmeiporul@gmail.com"style={{color:"#ffffff",textDecoration:"none"}}><FontAwesomeIcon icon={faEnvelope} />  techmeiporul@gmail.com</a>
        </div>
      </div>
      {/*Mobile responsive*/}
      <div className='d-block d-md-none' style={{ paddingTop: "100px",minHeight:"100vh" }}>
        {jobData.map((job, idx) => (
          <div key={idx} className='card shadow-sm mb-3 pb-3 mx-3 '>
            <h4 className='card-title text-center mt-2'>{job.Position}</h4>
            <p><strong>Posting_Date:</strong>{job.Location}</p>
            <p><strong>Posting_Date:</strong>{job.Posting_Date}</p>
            <p><strong>Posting_Date:</strong>{job.Experience}</p>
            <p><strong>Posting_Date:</strong>{job.Vacancies}</p>
            <Link to={job.route} className='btn btn-success mx-5'>Job description</Link>

          </div>
        ))}
        <div className='d-flex justify-content-center align-items-center flex-column card m-3 p-5' style={{ backgroundColor:'#57cc99', fontSize: "20px" }}>
          <p className="text-center" style={{ color: "#6f1d1b" }}>Drop Your Resume here</p>
          <a href="mailto:techmeiporul@gmail.com" style={{ textDecoration: "none", color: "white", }}>techmeiporul@gmail.com</a>
        </div>
      </div>
      <Footer/>
    </div>
    
  )
}

export default Positions;