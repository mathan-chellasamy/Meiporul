import React from 'react';
import networksolutions from '../../assets/Networksolution.jpg';
import '../../styles/Networksolutions/Networksolutions.css';
import Footer from '../../utils/Footer/Footer';



function Networksolutions() {
    return (
        <div>
            <div className='Networksolutions-image'>
                <img src={networksolutions} className='networksolutions-img' alt='Networksolutions' />
            </div>

            <div className='Networksolutions-content'>
                <h3 style={{ background: "linear-gradient(90deg,green,white)" }}>Network Solution</h3>

                <p className='network-mains'>Remote-Driven, Security-Focused Networking for Modern Businesses</p>
                <p>At Meiporul Technologies, we understand that in today’s hyperconnected world, a robust and secure network is the backbone of every digital operation. As a startup IT company based in a remote location, our team of network engineers and IT professionals specializes in designing, configuring, and managing intelligent Network Solutions — entirely delivered from our remote workspaces.</p>
                <p >Despite operating from a non-urban region, we provide enterprise-grade services using cloud-based collaboration, secure access tools, and the latest network simulation software. We ensure that every client, no matter their size, has access to fast, stable, and secure digital infrastructure.</p>
                <p className='network-mains'>What We Offer in Network Solutions</p>
                <p className='network-subhead'>Network Architecture Design</p>
                <p>We architect customized LAN, WAN, WLAN, and hybrid network infrastructures based on business size, security needs, and application demand. From basic office networks to complex, multi-branch setups — we design scalable and fault-tolerant systems that support seamless data transmission.</p>
                <p className='network-subhead'> Router & Switch Configuration</p>
                <p>Using industry-standard practices, our remote network team configures routers, switches, firewalls, and access points to ensure smooth and secure communication. We work with brands like Cisco, MikroTik, and TP-Link, and manage both physical and cloud-based devices.</p>
                <p className='network-subhead'> VPN & Remote Access Setup</p>
                <p>We specialize in Virtual Private Network (VPN) deployment that enables secure remote access to internal systems. With tools like OpenVPN, WireGuard, and Cisco AnyConnect, we create encrypted communication tunnels for remote teams, branch offices, and distributed users.</p>
                <p className='network-subhead'>Network Security & Firewalls</p>
                <p>Security is at the core of our networking services. We deploy firewalls, intrusion detection systems (IDS), access control lists (ACLs), VLAN segmentation, and endpoint security protocols to protect your network from unauthorized access and cyber threats.</p>
                <p className='network-subhead'> Cloud Networking</p>
                <p>We help businesses shift from on-premise to cloud-based networking solutions, supporting platforms such as AWS VPC, Azure Virtual Networks, and Google Cloud Interconnect. Our solutions ensure agility, scalability, and cost control.</p>
                <p className='network-mains'>Our Tools & Technologies</p>
                <p>We use a combination of real and virtual lab environments to ensure precise simulation and secure implementation, including:</p>
                <p className='network-subhead'>1.Cisco Packet Tracer / GNS3 / EVE-NG</p>

                <p className='network-subhead'>2.Wireshark for Packet Analysis</p>
                <p className='network-subhead'>3.pfSense for Open-Source Firewall Deployment</p>
                <p className='network-subhead'>4.Ubiquiti UniFi for Enterprise-Grade WLANs</p>
                <p className='network-subhead'>5.Cloudflare, Fortinet, and MikroTik for security and routing</p>
                <p className='network-mains'>Who Needs Our Network Solutions?</p>
                <p>Small to Medium Businesses (SMBs) looking to upgrade connectivity</p>
                <p>Remote-first teams needing secure access to internal systems</p>
                <p>Educational institutions and training centers</p>
                <p>Government & NGO sectors with limited on-site IT resources</p>
                <p>E-commerce platforms, BPOs, and IT service providers</p>
                <p className='network-mains'>Why Choose Meiporul Technologies?</p>
                <p><span>Remote Delivery Model:</span> Designed for scalability without geographical limitations</p>
                <p><span> Affordable for Startups: </span>We offer professional-grade solutions at budget-friendly rates</p>
                <p><span>Security-First Approach: </span> Every layer is designed with enterprise security in mind</p>
                <p><span>24/7 Monitoring :</span>   We provide uptime tracking and on-demand support</p>
                <p><span>Documentation & Reporting: </span>  Transparent reports for every configuration step
                    Let our remote network experts help you establish, secure, and scale your IT infrastructure.</p>
                <p className='network-subhead'>
                    Contact us today to explore how we can build your connected future — from wherever you are.</p>
            </div>
            <Footer />
        </div>
    );

};
export default Networksolutions 