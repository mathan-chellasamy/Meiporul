import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/Jobdescription/Jobdescrip.css';
import { Link } from 'react-router-dom';
import Footer from '../../utils/Footer/Footer';

function Jobdescmobile() {
  return (
    <div
      className="container-fluid"
      style={{
        paddingTop: "100px",
       backgroundColor:"#f1faee",
        minHeight: "100vh"
      }}
    >
      <div className="container">
        <h1 className="text-center text-dark mb-3">Job Description</h1>
        <h2 className="text-center text-dark" >
          App Developer
        </h2>

        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <p className="textjob text-center mt-4">
              Learn about the entire lifecycle of developing a mobile app.
            </p>

            <ul className="pt-4">
              <li className="textjob">App Development using Figma, Flutter</li>
              <li className="textjob">UI/UX Implementation</li>
              <li className="textjob">API Integration</li>
            </ul>

            <h5 className="textjob mt-4">Tools</h5>
            <ul>
              <li className="textjob">
                <strong>Development Environments: </strong>Android Studio, Visual Studio Code
              </li>
              <li className="textjob">
                <strong>Version Control: </strong>Git, GitHub
              </li>
              <li className="textjob">
                <strong>UI/UX Tools: </strong>Figma
              </li>
            </ul>

            <p className="textjob mt-4" style={{ textAlign: "justify" }}>
              A practical opportunity to experience the entire mobile app development lifecycle is provided by the Mobile Developer Internship for students and aspiring developers. Using cutting-edge tools and frameworks, interns gain knowledge on how to develop and improve mobile applications during their internship.
            </p>

            <h5 className="textjob mt-4">Database</h5>
            <ul className="textjob">
              <li>Firebase Realtime DB</li>
            </ul>

            <h5 className="textjob mt-4">Version Control</h5>
            <ul className="textjob">
              <li>Git, GitHub/GitLab</li>
            </ul>

            <h5 className="textjob mt-4">Objectives</h5>
            <ul className="textjob">
              <li>Introduce interns to real-world mobile development workflows</li>
              <li>Strengthen coding skills in native (Android/iOS) or cross-platform environments</li>
              <li>Encourage best practices in UI/UX, version control, and performance optimization</li>
              <li>Foster teamwork and agile collaboration through live projects</li>
            </ul>
            <h5 className="textjob mt-4">Testing and Debugging</h5>
            <ul className="textjob">
              <li><strong>Testing:</strong>Espresso, XCTest, Flutter Driver, manual testing</li>
              <li><strong>Android: </strong>Java, Kotlin, Android Studio</li>
              <li><strong>iOS:</strong>Swift, SwiftUI, Xcode</li>
              <li><strong>Cross-platform: </strong>Flutter (Dart), React Native (JavaScript)</li>
              <li>Firebase, Supabase, Node.js, Python Flask, REST/GraphQL APIs</li>
            </ul>

            
            <div className="d-flex flex-column align-items-center text-center mt-4">
              <Link to="/interns" className="btn btn-primary mb-3">
                Apply
              </Link>

              {/* Hide "Or" on small screens */}
              <p className="d-none d-md-block mb-1">Or</p>

              <p className="mb-0">
                Drop your resume at:&nbsp;
                <a
                  href="mailto:techmeiporul@gmail.com"
                  style={{ wordBreak: "break-word", color: "#14213d" }}
                >
                  techmeiporul@gmail.com
                </a>
              </p>

              <Link to="/positions" className="btn btn-warning my-3">
                Back to view positions
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}

export default Jobdescmobile;

