import React, { useState } from 'react'
import { Link } from 'react-router-dom'
function NonIt() {
    const [userCheck,setuserCheck]=useState(false)
    return (
        <div>
            <div className='container-fluid' style={{ paddingTop: "100px", backgroundColor: "#e0e1dd", minHeight: "120vh" }}>
                <div className='row'>
                    <h1 className='text-center mb-4'>FREELANCERS (NON-IT)</h1>
                    <div className='col-12 col-md-10 col-lg-12 d-flex justify-content-center align-items-center flex-column '>
                        <p>The Freelancers – Non-IT Internship is an immersive, full-time (8 hours/day) engagement designed for self-employed individuals, independent professionals, and career changers seeking structured experience in non-technical domains. The program provides hands-on training, guided mentorship, and a professional environment to help participants build competencies and portfolios aligned with today’s evolving job landscape.

                        </p>
                        <br />
                        <p>Key areas covered include content writing, virtual assistance, customer support, social media management, data entry, research analysis, and remote administrative support. Interns work on live projects that emulate real business challenges, enabling them to develop task ownership, time efficiency, and client-oriented delivery skills.</p>
                        <br />
                        <p>In addition to technical execution, the internship focuses on enhancing soft skills such as communication, organization, problem-solving, and remote collaboration. Interns receive regular feedback, participate in structured performance assessments, and learn to work with productivity tools, content platforms, and task management systems.
                        </p>
                        <br />
                        <p>Mentorship plays a central role in the learning journey. Participants are guided by experienced professionals who share best practices, industry insights, and career advice tailored to freelance and non-technical work streams. Whether transitioning from another profession or formalizing freelance experience, this internship provides the structure, guidance, and credibility necessary for career advancement.</p>
                        <br />
                        <p>Ideal for individuals looking to diversify their income streams, strengthen their resumes, or enter remote-friendly roles, this program ensures a robust foundation in essential business functions, preparing candidates for a wide range of roles across industries.
                        </p>
                    </div>
                </div>
                <div className='d-flex justify-content-center align-items-center m-4'>
                    <Link to="/interns" className='btn btn-success'>View other domain</Link>
                </div>
                <div className='d-flex justify-content-center align-items-center m-4'>
                    <input type='checkbox' id='checkbox' required checked={userCheck} onChange={()=>{setuserCheck(!userCheck)}}/>
                    <label>I agree to terms and Conditions</label>
                </div>
                {userCheck&&(
                    <div className='d-flex justify-content-center align-items-center m-4'>
                        <Link to="/apply" className='btn btn-primary'>Apply</Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default NonIt