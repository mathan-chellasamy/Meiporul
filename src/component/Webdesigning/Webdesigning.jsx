import React from "react";
import webdesigning from '../../assets/Webdesign.jpg';
import '../../styles/Webdesigning/Webdesigning.css';
import Footer from "../../utils/Footer/Footer";



function Webdesigning() {
    return (
        <div>
            <div className='Webdesigning-image'>
                <img src={webdesigning} className='webdesigning-img' alt='Webdesigning' />
            </div>

            <div className='Webdesigning-content'>
                <h3 style={{ background: "linear-gradient(90deg,green,white)" }}>Web Designing</h3>
               
                <p className="web-mains">Design That Delivers — UI/UX Solutions Built for Performance, Clarity & Growth</p>
                <p>At Meiporul Technologies, web design is more than just visual appeal — it’s about crafting functional, intuitive, and fast-performing interfaces that align with business goals. As a startup IT company working remotely, we specialize in UI/UX design services that elevate user experiences and drive real digital outcomes.</p>
                <p>From startups needing their first MVP to SMEs looking for a design upgrade, our team of remote UI/UX designers, frontend developers, and brand creatives collaborate to build responsive, modern, and purpose-driven web interfaces. Every layout we build is rooted in research, usability, and scalability.</p>
                <p className="web-mains">Our Remote-Driven Web Design Capabilities</p>
                <p className="web-subhead">UI/UX Design</p>
                <p>Responsive Web Layouts</p>
                <p>Mobile-First Interface Design</p>
                <p>Admin Dashboards & Portals</p>
                <p>SaaS Platform UI/UX</p>
                <p>Landing Pages & Marketing Sites</p>
                <p>We use tools like Figma, Adobe XD, Sketch, and InVision to deliver designs that work seamlessly across devices and browsers.</p>
                <p className="web-subhead">Frontend Development</p>
                <p>Responsive HTML/CSS</p>
                <p>JavaScript & TypeScript</p>
                <p>Component-Based Architecture</p>
                <p>Web Animations (GSAP, Framer Motion)</p>
                <p>SEO-Optimized Code Structures</p>
                <p>We focus on performance, accessibility (WCAG standards), and code modularity for long-term maintainability.</p>
                
                <p className="web-subhead"> Branding & Visual Identity</p>
                <p>For early-stage startups, we help craft your digital brand identity, including:</p>
                <p>Logo Design</p>
                <p>Typography & Color Systems</p>
                <p>Style Guides</p>
                <p>Component Libraries</p>
                <p>Iconography Sets</p>
                <p>Our goal is to ensure brand consistency across your website and product, giving a professional edge to your startup image.</p>
                <p className="web-subhead">CMS-Based Web Design</p>
                <p>Need a fast, editable site? We design and develop dynamic websites using content management systems like WordPress, Webflow, or Ghost. You get custom themes with drag-and-drop flexibility to update content without technical effort</p>
                <p className="web-subhead">Web Accessibility & UX Audits</p>
                <p>We conduct UX audits, accessibility checks, and performance evaluations on existing websites to ensure compliance with modern standards. This is crucial for improving bounce rates, conversions, and user retention.</p>
                <p className="web-subhead">Designed Remotely, Delivered Globally</p>
                <p>Despite being a remote startup based in a non-urban zone, our design process is collaborative, fast, and transparent. We use tools like Slack, Notion, Zoom, and Trello to keep you involved in every design decision. You see your project evolve screen by screen — without stepping into a physical office.</p>
                <p className="web-mains">Tools & Technologies We Use</p>
                <p><span>Design: </span>Figma, Adobe XD, Sketch, Illustrator</p>
                <p><span>Frontend:</span> React.js, Vue.js, Next.js, Tailwind CSS</p>
                <p><span>Prototyping: </span>InVision, Marvel, Zeplin</p>
                <p><span>CMS:</span> WordPress, Webflow, Ghost</p>
                <p><span>Testing:</span> Lighthouse, WAVE, BrowserStack</p>
                <p className="web-mains">Why Choose Meiporul Technologies?</p>
                <p>Design-Led Startup Mindset</p>
                <p>Pixel-Perfect Remote Work Output</p>
                <p>Fully Responsive & Cross-Platform Designs</p>
                <p> Reusable UI Components & Systems</p>
                <p>Fast Turnaround with Agile Collaboration</p>
                <p className="web-mains">From Concepts to Clicks — We Design With Purpose</p>
                <p>As a startup ourselves, we understand the value of time, clarity, and cost-efficiency. Our remote design team helps you go live with confidence, presenting a visually powerful, technically sound product that speaks directly to your audience.

                </p>
                <p>Let us help you turn ideas into interfaces — interfaces into impact.</p>
                <p className="web-subhead">Connect with us to design your next digital experience.</p>








            </div>
            <Footer />
        </div>
    );

};
export default Webdesigning 