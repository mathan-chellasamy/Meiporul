import React from 'react'; 
import engineeringservices from '../../assets/Engineeringservices.jpg';  
import '../../styles/Engineeringservices/Engineeringservices.css'; 
import Footer from '../../utils/Footer/Footer';

function Engineeringservices() {
return (
    <div>
        <div className='Engineeringservices-image'>
            <img src={engineeringservices} className='Engineeringservices-img' alt='Engineeringservices' />
        </div>

        <div className='Engineeringservices-content'>
            <h3 style={{background:"linear-gradient(90deg,green,white)",color:"white"}}>Engineering Services</h3> 
           <p className='Engservice-mains'>Rising From Remote – Digitally Delivered Engineering Solutions </p>
           <p>At Meiporul Technologies, we may be a startup from a remote corner of the map, but our engineering vision knows no boundaries. With a commitment to quality, precision, and innovation, we offer digitally enabled engineering services that align with modern industry demands. Powered by passion, guided by technology, and driven by purpose — we are a startup with a strong foundation in IT-based engineering solutions.</p>
           <p>We believe every great structure, product, or process starts with intelligent engineering. Our remote team of talented engineers, designers, and technical minds are committed to delivering value-driven, cost-effective, and technically sound services for industries looking to modernize and scale.</p>
          
            <p className='Engservice-mains'>Our Engineering Focus</p>
            <p>As a growing team in a digitally connected world, we use advanced engineering software, IT tools, and cloud-based platforms to deliver professional services from design to delivery — all remotely.</p>
          
            <p className='engservice-subhead'> CAD Design & Drafting</p>
            <p>Using industry-grade tools like AutoCAD, SolidWorks, and CATIA, we create accurate 2D and 3D CAD models, component drawings, fabrication diagrams, and manufacturing plans. We support mechanical, structural, and product engineering needs with precision.</p>
        <p className='engservice-subhead'>Product Engineering & Development</p>
        <p>From idea to prototype, our engineering services support product lifecycle management (PLM) through virtual prototyping, digital design validation, and real-time iteration — all enabled by remote collaboration.</p>
        <p className='engservice-subhead'> Mechanical Engineering Solutions</p>
        <p>Our team handles digital mechanical design, stress analysis, and thermal modeling for industrial components, assemblies, and machine elements using tools like ANSYS, Creo, and Fusion 360.</p>
        <p className='engservice-subhead'>Electrical & Electronic Design</p>
        <p>We offer PCB design, circuit simulation, and wiring diagrams using software like Altium Designer, Eagle, and MATLAB Simulink, catering to clients developing smart electronics and embedded systems.</p>
        <p className='engservice-subhead'> Structural Engineering Support</p>
        <p>Leveraging Revit Structure and STAAD.Pro, we deliver structural layouts, load calculations, and reinforcement drawings, supporting architects, builders, and civil contractors in need of technical backbone services.</p>
        <p className='engservice-subhead'>Technical Documentation & BOM Creation</p>
        <p>We generate professional engineering documentation, part lists (BOMs), operation manuals, and digital assembly guides that meet global standards for procurement and manufacturing</p>
        <p  className='Engservice-mains'>Our Remote-First Engineering Model</p>
        <p>Though headquartered in a rural and remote region, we operate in a cloud-enabled, digitally connected environment. Our engineers work remotely but collaborate continuously via secure cloud storage, version-controlled platforms, and real-time conferencing tools.</p>
        <p>This remote delivery model allows us to reduce overheads, remain agile, and pass those benefits to our clients — delivering quality services at startup-friendly pricing.</p>
        <p className='Engservice-mains'>Sectors We Support</p>
        <ul>
        <p>Product Design & Development</p>
        <p>Manufacturing & Industrial Engineering</p>
        <p>Automotive & Aerospace Components</p>
        <p>Civil & Structural Engineering Support</p>
        <p>Smart Devices & Embedded Systems</p>
        <p>Renewable Energy & Green Tech Projects</p>
        </ul>
        <p className='Engservice-mains'>Why Choose Meiporul Technologies?</p>
        <p><span>Startup Spirit, Strong Skillset: </span>We may be new, but we bring passion, precision, and the hunger to grow.</p>
        <p> <span>Technology-Enabled Delivery:</span>Fully remote services using latest engineering tools and platforms.</p>
        <p><span>Scalable & Affordable:  </span>Tailored for startups, SMEs, and small engineering teams.</p>
        <p><span>Attention to Detail: </span>Every drawing, every simulation, every document is created with care..</p>
        <p><span>Transparent Process:  </span>We communicate clearly, deliver timely, and support continuously.</p>
        <p className='Engservice-mains'>From Remote Roots to Digital Heights</p>
        <p>
At Meiporul Technologies, we are building our future project by project. From our small beginning in a remote location, we are already making a difference — proving that great engineering doesn’t need a big city, only big vision..</p>
       <p>If you're looking for a team that’s technically equipped, digitally connected, and deeply committed to quality — we’re ready to engineer your ideas into reality.</p>
       <p  className='engservice-subhead'>Contact us today. Let’s innovate, design, and build — together.</p>
        </div>
        <Footer /> 
    </div>
); 
}; 
export default Engineeringservices 
