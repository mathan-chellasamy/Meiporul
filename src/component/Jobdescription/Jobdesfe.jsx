import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'
import '../../styles/Jobdescription/Jobdescrip.css';
import {Link} from 'react-router-dom'
import Footer from '../../utils/Footer/Footer';
function Jobdesfe() {
    return (
        <div className='container-fluid' style={{ paddingTop: "100px",  backgroundColor:"#f1faee", minHeight: "100vh" }}>
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-12 col-md-10 col-lg-8'>

                        <h1 className='text-center text-dark mb-3'>Job Description</h1>
                        <h2 className='text-center text-dark' >Junior Software Developers - Frontend</h2>
                        <p className='textjob text-center mt-4'>Shaping Interfaces. Building Experiences. Learning by Doing.</p>

                        <h5 className='textjob pt-3'>Skills</h5>
                        <ul className='pt-2 textjob'>
                            <li>App Development using Figma, Flutter</li>
                            <li>UI/UX Implementation</li>
                            <li>API Integration</li>
                        </ul>

                        <p className='textjob text-start mt-4'>
                            The Frontend Developer Internship provides students and aspiring professionals with a hands-on experience in creating programs that interact with users. Building dynamic, responsive, and accessible online interfaces with contemporary tools, frameworks, and design concepts is a practical experience that interns acquire.
                        </p>

                        <h5 className='textjob pt-3'>Foundation Setup</h5>
                        <ul className='pt-2 textjob'>
                            <li>HTML5, CSS3, JavaScript ES6+ fundamentals</li>
                            <li>Developer tools setup (VS Code, Git, browser dev tools)</li>
                            <li>Git & GitHub basics for version control</li>
                        </ul>

                        <h5 className='textjob pt-3'>Frameworks & UI Components</h5>
                        <ul className='pt-2 textjob'>
                            <li>Introduction to React.js or chosen JS framework</li>
                            <li>Component-based architecture and state management</li>
                            <li>Building reusable UI components (buttons, cards, modals)</li>
                        </ul>

                        <h5 className='textjob pt-3'>API Integration & Interactivity</h5>
                        <ul className='pt-2 textjob'>
                            <li>Fetching and displaying data using REST APIs</li>
                            <li>Handling forms, events, and user input</li>
                            <li>Dynamic rendering and conditional logic</li>
                        </ul>

                        <h5 className='textjob pt-3'>Final Project & Review</h5>
                        <ul className='pt-2 textjob'>
                            <li>Build a complete frontend project (dashboard, portfolio, app UI)</li>
                            <li>Implement routing, loading states, and responsive layout</li>
                            <li>Final demo presentation, code review, and feedback</li>
                        </ul>

                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-12 d-flex flex-column align-items-center text-center mt-3">
                            <Link to="/interns" className="btn btn-primary mb-3">Apply</Link>

                            <p className="mb-1 d-none d-md-block">Or</p>

                            <p className="mb-0">
                                Drop your resume at:&nbsp;
                                <a
                                    href="mailto:techmeiporul@gmail.com"
                                    style={{ wordBreak: "break-word", color: "#14213d" }}
                                >
                                    techmeiporul@gmail.com
                                </a>
                            </p>
                            <Link to="/positions" className='btn btn-warning my-3'>Back to view positions</Link>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    )
}

export default Jobdesfe;
