import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Freshers() {
    const[userCheck,setuserCheck]=useState(false)
    return (
        <div>

            <div className='container-fluid' style={{ paddingTop: "100px", backgroundColor: "#e0e1dd", minHeight: "120vh" }}>
                <div className='row'>
                    <h1 className='text-center mb-4'>FRESHERS</h1>
                    <div className='col-12 col-md-10 col-lg-12 d-flex justify-content-center align-items-center flex-column '>
                        <p>The Freshers – College Internship Program is a strategically structured initiative aimed at empowering final-year students and recent graduates with essential industry exposure and hands-on learning. This full-time engagement (typically 8 hours per day) is designed to bridge the academic-to-professional transition through a comprehensive learning environment that mirrors real-world organizational workflows.</p>
                        <br />
                        <p>Interns are introduced to foundational domains such as software development, quality assurance, UI/UX design, data analytics, cloud computing, and digital transformation practices, based on their academic background and interests. The program follows a project-oriented approach, enabling participants to apply theoretical knowledge to practical scenarios, while gaining insight into agile methodologies, collaborative development cycles, and end-to-end project delivery.</p>
                        <br />
                        <p>Each intern is mentored by experienced professionals, fostering a knowledge-sharing ecosystem where learning is not limited to tasks, but extends to strategic thinking, professional communication, and continuous improvement. Regular feedback sessions, performance evaluations, and peer reviews ensure that the interns are aligned with industry expectations and demonstrate measurable progress.</p>
                        <br />
                        <p>Furthermore, the program integrates professional development workshops on topics such as resume building, career planning, time management, and corporate etiquette, preparing candidates for successful employment or advanced internships. Exposure to client communications, team meetings, and performance reporting further develops interpersonal and collaborative skills.</p>
                        <br />
                        <p>This internship serves as a launching platform for young professionals, equipping them with the competence, confidence, and clarity to navigate their early career with direction and purpose.</p>
                    </div>
                </div>
                <div className='d-flex justify-content-center align-items-center m-4'>
                    <Link to="/interns" className='btn btn-success'>View other domain</Link>
                </div>
                <div className='d-flex justify-content-center align-items-center m-2'>
                    <input type="checkbox" id='checkbox'checked={userCheck} onChange={()=>{setuserCheck(!userCheck)}} required/>
                    <label>I agree to terms and conditions</label>
                </div>
                {userCheck&&(
                    <div className='d-flex justify-content-center align-items-center'>
                        <Link to="/apply" className="btn btn-primary">Apply</Link>
                    </div>
                )}
                

            </div>


        </div>
    )
}

export default Freshers