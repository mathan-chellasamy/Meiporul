import React, { useState } from 'react'
import { Link } from 'react-router-dom'
function WorkWomen() {
    const [userCheck,setuserCheck]=useState(false)
    return (
        <div>

            <div className='container-fluid' style={{ paddingTop: "100px", backgroundColor: "#e0e1dd", minHeight: "120vh" }}>
                <div className='row'>
                    <h1 className='text-center mb-4'>HOME-MAKERS (IT)</h1>
                    <div className='col-12 col-md-10 col-lg-12 d-flex justify-content-center align-items-center flex-column '>
                        <p>The Housewives – IT (Part-Time) Internship is a purpose-driven initiative tailored for women managing household responsibilities while aspiring to build or resume a career in the technology sector. With flexible working hours (less than 8 hours/day) and fully remote options, this program offers a supportive pathway into the world of IT, blending learning, practice, and empowerment.
                        </p>
                        <br />
                        <p>The curriculum focuses on skill development across high-demand domains such as web development, software testing, digital marketing, content management systems (CMS), and basic programming languages like HTML, CSS, JavaScript, and Python. Learning is delivered through bite-sized modules and real-time projects that allow participants to build practical expertise at their own pace.</p>
                        <br />
                        <p>Participants receive mentorship from industry practitioners who provide structured guidance, technical knowledge, and constructive feedback. The program fosters a safe and inclusive learning environment, encouraging collaboration and confidence-building. Weekly check-ins, task-based evaluations, and interactive sessions ensure steady progress while respecting the flexibility needed by each intern.</p>
                        <br />
                        <p>This initiative also emphasizes upskilling and career reintegration. Whether a participant is returning to work after a career break or entering the tech space for the first time, the internship provides a well-defined track to develop a strong portfolio, improve digital literacy, and prepare for freelance or full-time IT roles.</p>
                        <br />
                        <p>Designed with empathy and ambition, this internship embodies the belief that talent knows no boundaries. It empowers women to leverage their potential, gain market-relevant experience, and contribute meaningfully to the digital workforce.
                        </p>
                    </div>
                </div>
                <div className='d-flex justify-content-center align-items-center m-4'>
                    <Link to="/interns" className='btn btn-success'>View other domain</Link>
                </div>
                <div  className='d-flex justify-content-center align-items-center m-4'>
                    
                    <input type='checkbox' id='checkbox' checked={userCheck} onChange={()=>{setuserCheck(!userCheck)}}/>
                    <label>I agree to terms and Conditions</label>
                </div>
                {userCheck&&(
                    <div className='d-flex justify-content-center align-items-center m-4' >
                        <Link to="/apply" className='btn btn-primary'>Apply</Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default WorkWomen