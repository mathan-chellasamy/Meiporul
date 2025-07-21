import React from "react";
import domainregistration from '../../assets/Domainregistration.png';
import '../../styles/Domainregistration/Domainregistration.css';
import Footer from "../../utils/Footer/Footer";




function Domainregistration() {
    return (
        <div>
            <div className='Domainregistration-image'>
                <img src={domainregistration} className='domainregistration-img' alt='Domainregistration' />
            </div>

            <div className='Domainregistration-content'>
                <h3 style={{ background: "linear-gradient(90deg,green,white)" }}>Domain Registration</h3>


                <p className="domain-mains">Your Digital Identity Starts Here — Reliable, Remote, and Ready to Launch</p>
                <p>In today’s digital-first landscape, your domain name is your brand’s identity — the starting point of your online presence. At Meiporul Technologies, we help individuals, startups, and small businesses secure professional domain names, with full ownership and long-term support.
                </p>
                <p>As a remote-first IT startup, we offer end-to-end domain registration services, assisting you in choosing, registering, and managing your digital address from anywhere — no physical setup required. Whether you're launching your first website, building a product portal, or developing multiple brand assets, our domain experts will guide you every step of the way.
                </p>
               <p className="domain-mains">Our Domain Registration Services</p>
               
               
                <p className="domain-subheaad">New Domain Registration</p>
                <p>We help you register top-level domains (TLDs) such as .com, .in, .net, .org, .tech, and industry-specific extensions like .ai, .app, .store, or .dev. Our service includes:</p>
                <p>Name availability checks</p>
                <p>Domain purchase guidance</p>
                <p>Instant remote registration</p>
                <p>DNS provisioning and email routing setup</p>
                <p>SSL certificate integration</p>
                <p className="domain-subheaad"> Domain Transfer & Consolidation</p>
               <p>Already own domains elsewhere? We facilitate secure domain transfers from existing registrars to centralize your assets with Meiporul. This improves management, billing, and technical control under one roof — even when working remotely.</p>
                <p>Bulk domain transfers</p>
                <p>Registrar migration planning</p>
                <p>WHOIS and DNS preservation</p>
                <p>Lock/unlock settings and verification</p>
              
                <p className="domain-subheaad">Business Email Setup (With Domain)</p>
                <p>A custom domain is incomplete without professional email addresses (e.g., you@yourcompany.in). We assist in setting up business-class email solutions using platforms like Google Workspace or Microsoft 365 — all integrated with your registered domain.</p>
                <p className="domain-subheaad">DNS Management & Configuration</p>
                <p>Beyond registration, we offer technical DNS configuration, critical for setting up websites, mail servers, APIs, or cloud applications. Our team configures A records, CNAMEs, MX records, SPF, DKIM, and DMARC policies — all remotely and securely.
</p>
                <p className="domain-subheaad"> Domain Security & Renewal Monitoring</p>
                <p>To protect your brand identity, we implement auto-renewals, domain locking, and WHOIS privacy. You never have to worry about domain expiration or unauthorized changes.</p>
                <p  className="domain-mains">Why Domain Matters for Startups</p>
<p>For startups, your domain name is your first impression. It builds credibility, makes your brand searchable, and enables product deployment under a recognizable identity. With Meiporul Technologies, even as a remote team, you gain access to:</p>
                <p>Fast digital onboarding</p>
                <p>Centralized domain and DNS control</p>
                <p>Scalable domain management as you grow</p>
                <p>Technical consultation on naming conventions</p>
                <p className="domain-mains">Tools & Registrars We Work With</p>
                <p><span>ICANN-accredited registrars:</span>Namecheap, GoDaddy, Google Domains, Hostinger</p>
                <p><span>DNS Platforms:</span> Cloudflare, AWS Route 53, DigitalOcean DNS</p>
                <p><span>Email & Hosting Tools: </span>Zoho Mail, Google Workspace, cPanel, Microsoft 365</p>
                <p><span>Security Tools:</span>Security Tools: WHOIS protection, SSL/TLS, DNSSEC
</p>
                <p className="domain-mains">Remote Setup, Real-Time Control</p>
                <p>Meiporul Technologies operates entirely via remote infrastructure, using secure channels for client support, payments, and domain provisioning. Our team ensures that your domain is registered within minutes, regardless of your location — all while maintaining compliance with ICANN policies.</p>
                <p className="domain-mains">Why Choose Meiporul Technologies?</p>
                <p>Remote-First IT Domain Management</p>
                <p>Fast Registration, Transparent Pricing</p>
                <p>DNS Security & Privacy Control</p>
                <p>Easy Renewal & Transfer Policies</p>
                <p>Professional Email + Domain Bundles</p>
                <p className="domain-mains">Launch Your Brand, the Smart Way</p>
                <p >Being a startup ourselves, we understand how important it is to own your digital space from Day 1. Our domain services are startup-friendly, technically sound, and fully managed remotely, so you can focus on building while we manage the essentials.</p>
                <p>Let your brand begin with a domain you own and trust.</p>
                <p className="domain-subheaad">Contact Meiporul Technologies to register your domain today.</p>
            </div>
            <Footer />
        </div>
    );

};
export default Domainregistration;  