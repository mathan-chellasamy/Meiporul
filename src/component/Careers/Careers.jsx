import React from 'react';
import career from '../../assets/careers.jpg';
import '../../styles/Careerstyle/Careers.css';
import Footer from '../../utils/Footer/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Link} from 'react-router-dom'
function Careers() {
    return (
        <div>
            <div className='careerimage-container'>
                
                <img src={career} className='career' alt="career" />
                
            </div>
            <div className='career-container'>
                <h2>CAREERS</h2>

                <p><strong>MEIPORUL TECHNOLOGIES</strong> Technology has the ability to change industries, enhance lives, and impact the future, in our opinion at Meiporul Technologies.  We are constantly searching for brilliant people who share our passion for using cutting-edge digital solutions to solve important challenges since our firm is founded on innovation, honesty, and impact.  We encourage you to investigate a career with us if you're motivated to provide tangible value, inspired by advancement, and driven by curiosity. The effect of our efforts is something we are proud of.  The industries that employ our solutions include banking, healthcare, education, retail, logistics, and government. We create scalable platforms and AI-driven apps, install secure cloud systems, and streamline business processes.  Every project offers a fresh chance for original thought, education, and quantifiable impact.  You will be contributing to meaningful long-term change at Meiporul Technologies in addition to resolving technical issues. We have a vibrant, encouraging, and welcoming workplace.  We understand that innovation is not confined to isolated areas.  We create cross-functional teams in order to bring together a variety of viewpoints and skill sets.  We support candid communication, respect for one another, and unrestricted idea sharing, irrespective of position or experience.  We also think that flexibility is key to long-term success, which is why we provide remote and hybrid work choices, contemporary collaboration technologies, and work-life balance policies.  Professional growth is a fundamental aspect of our culture.  Helping our staff members develop their skills and realize their full potential is something we are dedicated to.  Technical certifications, leadership development programs, mentorship opportunities, and educational materials are all available to team members. Selecting a workplace is a life-changing decision, and we think that choice should be earned daily.  You're not simply joining a team when you join Meiporul Technologies; you're joining a community of individuals who are dedicated, focused, and enthusiastic about using technology for good.  We realize there is still much more to come, but we are proud of what we have created thus far.  To that end, we are seeking people who are eager to take on challenging tasks, offer valuable insights, and develop with us as we jointly shape the technology of the future.  Check for chances at Meiporul Technologies if you're prepared to advance your career and contribute to something significant.  You may begin your next exciting chapter here.</p>
                
               

                {/*<h2>CURRENT OPENINGS</h2>*/}
            </div>
            <div className='d-flex justify-content-center align-items-center' style={{height:"20vh"}}>
                <Link to="/positions" className='btn btn-primary '>View our current positions</Link>
            </div>
            
            <Footer />
        </div>
    )
}

export default Careers;