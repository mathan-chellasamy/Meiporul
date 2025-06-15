import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function Positions() {
  const jobData = [{ Position: "Junior Software Developer-BE", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3" }
    , { Position: "Junior Software Developer-FE", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3" }
    , { Position: "Junior Devops Engineer", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3" }
    , { Position: "Digital Marketing AI/ML", Location: "Remote", Posting_Date: "14/6/2025", Experience: "2024,2025 Freshers", Vacancies: "3" }]
  return (
    <div style={{ background: "linear-gradient(90deg,#cddafd,#fad2e1)", height: "100vh" }}>
      <div className='d-none d-md-block container pt-5'>
        <table className='table table-hover table-bordered'>
          <thead className='table-dark'>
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
                    <Link to="/interns" className="btn btn-primary">Apply</Link>
                  </div>
                </td>
              </tr>

            ))}


          </tbody>
        </table>
        <div className='d-flex justify-content-center align-items-center'>
          <Link to="/careers" className='btn btn-success'>Back to Careers</Link>
        </div>
      </div>
      {/*Mobile responsive*/}
      <div className='d-block d-md-none pt-4'>
        {jobData.map((job, idx) => (
          <div key={idx} className='card shadow-sm mb-3 pb-3 mx-3 '>
              <h4 className='card-title text-center mt-2'>{job.Position}</h4>
              <p><strong>Posting_Date:</strong>{job.Location}</p>
              <p><strong>Posting_Date:</strong>{job.Posting_Date}</p>
              <p><strong>Posting_Date:</strong>{job.Experience}</p>
              <p><strong>Posting_Date:</strong>{job.Vacancies}</p>
              <Link to="/interns" className='btn btn-primary mx-5'>Apply</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Positions