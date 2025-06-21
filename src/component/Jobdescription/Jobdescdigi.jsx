import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../../styles/Jobdescription/Jobdescrip.css';
import { Link } from 'react-router-dom'
import Footer from '../../utils/Footer/Footer';
function Jobdescdigi() {
    return (
        <div className='container-fluid' style={{ paddingTop: "100px", backgroundColor:"#f1faee", minheight: "100vh" }}>
            <div className='row justify-content-center'>
                <h1 className='text-center text-dark mb-3'>Job Description</h1>
                <h2 className='text-center text-dark'>Digital Marketing AI/ML</h2>
                <div className='col-sm-12 col-md-10 col-lg-8'>

                    <h5 className='textjob mt-3'>Tools and Technologies used</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Canva & figma:</strong>Creative content and ad design</li>
                        <li><strong>Google Analytics & Search Console :</strong>Traffic and SEO tracking</li>
                        <li><strong>Meta Ads Manager: </strong>Social media ad campaigns</li>
                        <li><strong>Mailchimp: </strong>Email marketing</li>
                        <li><strong>SEMRush / Ubersuggest : </strong>Keyword research</li>
                        <li><strong>Trello / Notion : </strong>Task management</li>
                    </ul>
                    <p className='textjob'>The internship program in digital marketing provides practical experience in using real-world tools and platforms to create, carry out, and analyze online marketing initiatives. Interns collaborate with the marketing team during this time to learn about important topics like email marketing, social media, paid advertising, SEO, and content production.</p>
                    <h5 className='textjob mt-3'>Creative and Visual Design</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Canva :</strong> Used to create social media graphics, presentations, infographics, ad creatives, and posters with templates and drag-and-drop functionality. Ideal for quick, visually consistent designs</li>
                        <li><strong>Figma : </strong>Used for UI/UX mockups, landing page designs, and collaborative visual content creation. Interns often use it to prototype social media layouts, email templates, or digital banners</li>
                    </ul>
                    <h5 className='textjob mt-3'>Social Media Marketing</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Meta Business Suite :</strong>Schedule and manage content for Facebook and Instagram</li>
                        <li><strong>Buffer / Hootsuite / Later : </strong>Used to plan and automate social content publishing across platforms.</li>
                        <li><strong>Instagram Insights / LinkedIn Analytics :</strong>Measure performance and engagement metrics.</li>
                    </ul>
                    <h5 className='textjob mt-3'>SEO & Web Analytics</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Google Search Console : </strong>Monitor search performance and indexing.</li>
                        <li><strong>Google Analytics (GA4) : </strong>Understand traffic sources and user behavior.</li>
                        <li><strong>Ubersuggest / SEMrush: </strong>Conduct keyword research and competitive analysis</li>
                    </ul>
                    <h5 className='textjob mt-3'>Email Marketing</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Mailchimp / Brevo: </strong>Design responsive email campaigns and analyze open/click rates.</li>
                        <li><strong>HubSpot CRM: </strong>Manage contacts and automate email workflows.</li>

                    </ul>
                    <h5 className='textjob mt-3'>Content & Copywriting Tools</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>ChatGPT / Jasper AI: </strong>Ad copy, blog ideas, social captions</li>
                        <li><strong>Grammarly / Hemingway Editor :</strong>Grammar and readability enhancement</li>

                    </ul>
                    <h5 className='textjob mt-3'>Paid Advertising</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Google Ads / Meta Ads Manager</strong>Run campaigns with targeting and performance tracking.</li>
                        <li><strong>YouTube Ads  </strong>Promote video content using targeted keywords and audiences</li>

                    </ul>
                    <h5 className='textjob mt-3'>Team Collaboration & Management</h5>
                    <ul className='textjob pt-3'>
                        <li><strong>Notion / Trello / Asana: </strong>Task tracking and editorial calendar planning</li>
                        <li><strong>Google Docs / Sheets / Slides : </strong>Share reports, content calendars, and presentations</li>
                        <li><strong>Slack / Microsoft Teams: </strong>Communication and quick team feedback.</li>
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

export default Jobdescdigi