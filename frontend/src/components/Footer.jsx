import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiInstagram } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Services', href: '/services/rpo' },
        { name: 'Success Stories', href: '/#testimonials' },
        { name: 'Contact', href: '/contact' },
        { name: 'Careers', href: '/career' },
    ];

    const services = [
        { name: 'RPO Services', href: '/services/rpo' },
        { name: 'Strategic Consulting', href: '/services/rpo' },
        { name: 'Technology Solutions', href: '/services/rpo' },
        { name: 'Career Support', href: '/services/career-support' },
        { name: 'Job Placement', href: '/services/career-support' },
        { name: 'Skill Development', href: '/services/career-support' },
    ];

    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-content">
                    {/* Company Info */}
                    <div className="footer-column">
                        <h3 className="footer-logo">Techmorph Solution</h3>
                        <p className="footer-description">
                            Empowering businesses to hire top IT talent while supporting professionals in building global careers.
                        </p>
                        <div className="footer-social">
                            <a href="https://www.linkedin.com/company/techmorphsolution/" target="_blank" rel="noopener noreferrer" className="social-icon">
                                <FiLinkedin />
                            </a>
                            <a href="https://www.instagram.com/techmorph_solution?igsh=N21udTdsZjZ5bmJq&utm_source=qr" target="_blank" rel="noopener noreferrer" className="social-icon">
                                <FiInstagram />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-column">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.href}>{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="footer-column">
                        <h4 className="footer-heading">Our Services</h4>
                        <ul className="footer-links">
                            {services.map((service, index) => (
                                <li key={index}>
                                    <Link to={service.href}>{service.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-column">
                        <h4 className="footer-heading">Contact Us</h4>
                        <ul className="footer-contact">
                            <li>
                                <FiMapPin className="contact-icon" />
                                <span>
                                    Wyoming , USA
                                </span>
                            </li>
                            <li>
                                <FiPhone className="contact-icon" />
                                <a href="tel:+12345678900">Currently Unavailable</a>
                            </li>
                            <li>
                                <FiMail className="contact-icon" />
                                <a href="mailto:contact@techmorphsolution.com">contact@techmorphsolution.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} Techmorph Solution. All rights reserved.
                    </p>
                    <div className="footer-legal">
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Service</Link>
                        <Link to="/cookies">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
