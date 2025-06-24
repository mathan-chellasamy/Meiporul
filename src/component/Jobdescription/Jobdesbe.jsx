import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../../styles/Jobdescription/Jobdescrip.css';
import { Link } from 'react-router-dom'
import Footer from '../../utils/Footer/Footer';
function Jobdesbe() {
    return (
        <div className='container-fluid' style={{ paddingTop: "100px", backgroundColor:"#f1faee", minHeight: "100vh" }}>
            <div className='row justify-content-center'>
                <h1 className='text-center text-dark mb-3'>Job Description</h1>
                <h2 className='text-center text-dark'>Junior Software Developers - Backend</h2>
                <div className='col-sm-12 col-md-10 col-lg-8'>

                    <h5 className='textjob mt-3'>Tools and Technologies used</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Languages and Frameworks :</strong>Python & FastApi</li>
                        <li><strong>Database :</strong>PostgreSql & Mongodb</li>
                        <li><strong>Version Control: </strong>Git,Github,Github Action</li>
                        <li><strong>Data Tools :</strong>Pandas,Numpy,Json handling</li>
                    </ul>
                    <p className='textjob pt-3'>The intern team of backend developers is a committed bunch of tech enthusiasts who are mastering the craft of creating the foundation of mobile and online applications. In order to ensure smooth data flow and system performance, these interns design, construct, and maintain server-side logic in real-world development settings as part of their internship.</p>
                    <ul className='textjob pt-3'>
                        <li className='pb-2'><strong>Python Backend Development: </strong> Build scalable backend services and RESTful APIs using Python frameworks like FastAPI Framework.</li>
                        <li className='pb-2'><strong>AI Integration: </strong>Enable backend systems to serve AI predictions, generative content, or recommendations. Build APIs around AI models (chatbots, content generation, recommendations) to expose smart features to frontend and mobile clients. Learn how to manage real-time inference, caching, and AI rate-limiting. Explore ethical, secure, and optimized deployment of AI functionalities</li>
                        <li className='pb-2'><strong>Data Handling: </strong>Interns manage large datasets, preprocess input for AI models, and handle post-processing of generated outputs.</li>
                        <li className='pb-2'><strong>Data base: </strong>The foundation of any backend system is a database, which organizes, stores, and retrieves the data that applications require. Building a web application, mobile application, or AI-driven service requires selecting and utilizing the appropriate database where the interns can learn about PostgreSQL, MongoDB</li>
                    </ul>
                    <h5 className='textjob mt-3'>Deployment</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Containerization & Deployment: </strong>Docker, AWS EC2/Lambda, Heroku, Streamlit</li>
                        <li>  Learn best practices for deploying and scaling AI-powered systems</li>
                        <li><strong>Model Deployment: </strong>Exposure to deploying AI models via Docker, FastAPI, or cloud platforms like AWS Lambda, GCP, or Azure Functions</li>
                    </ul>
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

export default Jobdesbe