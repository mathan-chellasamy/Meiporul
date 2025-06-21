import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/Jobdescription/Jobdescrip.css';
import { Link } from 'react-router-dom';
import Footer from '../../utils/Footer/Footer';
function Jobdescdevops() {
  return (
    <div className='container-fluid ' style={{  backgroundColor:"#f1faee", minHeight: "100vh", paddingTop: "100px" }}>
      <div className='container'>
        <h1 className='text-center text-dark mb-3'>Job Description</h1>
        <h2 className='text-center text-dark'>DevOps Engineer</h2>

        <p className='textjob text-center mt-4'>Gain hands-on experience in Git, GitHub, CI/CD Automation, Cloud Infrastructure</p>

        <div className='row justify-content-center'>
          <div className='col-lg-8 col-md-10'>
            <ul className='pt-4'>
              <li className='textjob'><strong>Languages & Frameworks:</strong> Python, Java, Kotlin, Flutter, React Native</li>
              <li className='textjob'><strong>Version Control:</strong> Git, GitHub, (GitLab)</li>
              <li className='textjob'><strong>CI/CD:</strong> Jenkins, GitHub Actions</li>
              <li className='textjob'><strong>Containers & Orchestration:</strong> Docker, Kubernetes</li>
              <li className='textjob'><strong>IaC & Automation:</strong> Terraform, Ansible</li>
              <li className='textjob'><strong>Cloud Platforms:</strong> AWS, Azure, or GCP (depending on project)</li>
              <li className='textjob'><strong>Secrets Management:</strong> Docker Secrets, AWS Secrets Manager</li>
            </ul>
          </div>
        </div>

        <h3 className='textjob text-center mt-5'><strong>Learning, Building, and Automating at the Core of Technology</strong></h3>

        <p className='textjob text-center mt-2'>
          The primary goal of the DevOps internship is to help students or fresh graduates
        </p>

        <div className='row justify-content-center'>
          <div className='col-lg-8 col-md-10'>
            <ul className='py-3'>
              <li className='textjob'>Understand the DevOps culture and mindset</li>
              <li className='textjob'>Learn the use of automation tools for build, test, and deployment</li>
              <li className='textjob'>Manage cloud infrastructure efficiently</li>
              <li className='textjob'>Gain real-world exposure to CI/CD pipelines, containerization, and monitoring systems</li>
            </ul>
          </div>
        </div>
        <div className='row justify-content-center'>
          <div className='col-lg-8 col-md-10'>
            <h5 className='textjob'>Monitoring</h5>
            <ul className='py-3'>
              <li className='textjob'><strong>Monitoring & Logging: </strong>Prometheus, Grafana, ELK Stack, Datadog</li>
              <li className='textjob'><strong>APIs & Backend Integration :</strong>Firebase, REST APIs, GraphQL)</li>
            </ul>
          </div>
        </div>

        <div className='row justify-content-center'>
          <div className='col-lg-10 col-md-11 col-sm-12'>
            <p className='textjob' style={{ textAlign: "justify" }}>
              During the DevOps Engineering internship, interns can receive a life-changing introduction to automation,
              scalability, and contemporary software delivery. Modern engineering techniques, cloud platforms, and real-world
              technologies are all introduced to interns. Development and operations are combined in this structured learning
              experience, exposing interns to the methods and tools used to optimize software lifecycles from coding to deployment.
            </p>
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

export default Jobdescdevops;
