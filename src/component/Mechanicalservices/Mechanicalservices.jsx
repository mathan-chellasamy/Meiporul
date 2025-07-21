import React from 'react'; 
import mechanicalservices from '../../assets/Mechanicalservices2.jpg'; 
import '../../styles/Mechanicalservices/Mechanicalservices.css'; 
import Footer from '../../utils/Footer/Footer';

function Mechanicalservices() {
return (
    <div>
        <div className='Mechanicalservices-image'>
            <img src={mechanicalservices} className='mechanicalservices-img' alt='Mechanicalservices' />
        </div>

        <div className='Mechanicalservices-content'>
            <h3 style={{background:"linear-gradient(90deg,green,white)",color:"white"}}>Mechanical Services</h3> 
           <p className='mechservice-mains'>Smart Mechanical Solutions — From Remote Roots to Global Impact</p>
            <p >At Meiporul Technologies, we are redefining how mechanical engineering services are delivered in the digital age. Though we are a startup company based in a remote location, our mission is clear — to provide smart, IT-integrated mechanical services from the comfort of our home workspaces, using industry-standard tools, cloud platforms, and collaborative digital systems.</p>
            <p>With a team of remote IT professionals and mechanical design experts, we are building intelligent workflows to serve clients with agility, precision, and professionalism. We may be in the early stages of our journey, but we’re already delivering services that match modern engineering demands.</p>
            <p className='mechservice-mains'>Our Mechanical Engineering Capabilities</p>
            <p >We offer digitally powered mechanical services designed to help manufacturers, product designers, industrial engineers, and startups optimize their ideas and bring them to life. All our services are remotely delivered and fully backed by the latest design and simulation software.</p>
            <p className='mechservice-subhead'> 2D Drafting & 3D Modeling</p>
            <p >Using tools like AutoCAD, SolidWorks, Creo, and Fusion 360, we develop accurate mechanical drawings, part models, and assembly visuals. Whether it's a component or an entire system, we ensure clarity, accuracy, and industry compliance.</p>
            <p className='mechservice-subhead'>Product Design & Virtual Prototyping</p>
            <p  >Our engineers conceptualize and create digital prototypes of mechanical products using CAD and 3D modeling tools. We support Design for Manufacturing (DFM) and Design for Assembly (DFA) principles, helping clients reduce costs and improve efficiency before physical production begins.</p>
        <p className='mechservice-subhead'>Finite Element Analysis (FEA)</p>
        <p>We perform stress, thermal, and vibration analysis using tools like ANSYS and Abaqus to ensure mechanical components can withstand real-world conditions. These simulations reduce the risk of failure and optimize product performance.</p>
        <p  className='mechservice-subhead'>Manufacturing Drawing & GD&T</p>
        <p>We create production-ready drawings complete with Geometric Dimensioning and Tolerancing (GD&T). Our documentation supports CNC machining, fabrication, and assembly processes with professional standards.</p>
        <p className='mechservice-subhead'>BOM & Technical Documentation</p>
       <p>We provide structured Bill of Materials (BOM), exploded views, part manuals, and assembly instructions to support seamless procurement and manufacturing.</p>
        <p className='mechservice-subhead'>Reverse Engineering</p>
       <p>Our digital tools allow us to recreate mechanical designs from scanned models or legacy data using parametric modeling and feature-based design.</p>
       
        <p className='mechservice-mains'>A Remote-First Mechanical Team</p>
        <p>Although Meiporul Technologies operates from a rural or remote region, our delivery is fully digital. Our mechanical engineers work from home using cloud storage, secure collaboration platforms, and live design review tools. We meet deadlines, maintain version control, and deliver project files with the same standards as a traditional firm — but at a fraction of the cost.</p>
        <p>This remote delivery model helps us stay lean, pass on savings to clients, and operate with flexible capacity while maintaining professional-grade output.</p>
        <p className='mechservice-mains'>Industries We Support</p>
        <p>Product Design & Innovation</p>
        <p>Industrial Equipment & Tools</p>
        <p>Automotive Parts & Assemblies</p>
        <p>Consumer Electronics & Enclosures</p>
        <p>Machine Component Design</p>
        <p>Custom Fabrication & Fixtures</p>
        <p className='mechservice-mains'>Why Choose Meiporul Technologies?</p>
        <p><span>Remote but Reliable:</span> Professionally managed team working 100% from home with full accountability.</p>
       <p><span>Startup Energy: </span>Motivated engineers delivering modern mechanical solutions with focus and flexibility.</p>
       <p><span>Advanced Tools:</span> Using leading software (SolidWorks, ANSYS, Creo, AutoCAD) for modeling, analysis, and design.</p>
       <p><span>Affordable Service Models: </span>Designed for startups, SMEs, and companies looking for scalable, cost-effective solutions.</p>
       <p><span>Client-Focused Execution: </span>Personalized service with real-time updates, transparent milestones, and expert input.</p>
       
        <p className='mechservice-mains'>Building the Future, Digitally Engineered</p>
        <p>At Meiporul Technologies, we are small in size but big in vision. Our mechanical engineering services are designed to help companies innovate, improve, and implement — without limitations of location or infrastructure.</p>
        <p className='mechservice-subhead'>We don’t just design parts — we engineer ideas into reality. Let’s collaborate, create, and grow — together.</p>
        <p>Contact us today to get started with your mechanical project.</p>
        </div>
        <Footer /> 
    </div>
); 
}; 
export default Mechanicalservices 