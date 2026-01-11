import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiChevronDown, FiTarget, FiBriefcase, FiCompass, FiAward, FiUsers, FiHeart, FiCpu, FiTrendingUp } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const location = useLocation();
    const closeTimeoutRef = useRef(null);

    const handleMouseEnter = () => {
        if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current);
        }
        setIsServicesOpen(true);
    };

    const handleMouseLeave = () => {
        closeTimeoutRef.current = setTimeout(() => {
            setIsServicesOpen(false);
        }, 150);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        // Reset cursor when route changes
        document.body.style.cursor = 'default';

        return () => window.removeEventListener('scroll', handleScroll);
    }, [location.pathname]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        {
            name: 'Services',
            path: '#',
            dropdown: [
                {
                    name: 'RPO Services',
                    path: '/services/rpo',
                    icon: <FiTarget />,
                    desc: 'End-to-end recruitment process outsourcing for global scale.'
                },
                {
                    name: 'Career Support',
                    path: '/services/career-support',
                    icon: <FiAward />,
                    desc: 'Professional document and strategy support for job seekers.'
                },
                {
                    name: 'Interview Process',
                    path: '/services/recruitment-interview',
                    icon: <FiUsers />,
                    desc: 'Streamlined interview and assessment frameworks.'
                },
                {
                    name: 'IT Job Placement',
                    path: '/services/it-job-placement',
                    icon: <FiCpu />,
                    desc: 'Specialized tech role matching for elite engineers.'
                },
                {
                    name: 'Career Guidance',
                    path: '/services/career-guidance',
                    icon: <FiCompass />,
                    desc: 'Strategic roadmaps for professional evolution.'
                },
                {
                    name: 'Career Coaching',
                    path: '/services/career-coaching',
                    icon: <FiTrendingUp />,
                    desc: '1-on-1 performance and leadership coaching.'
                },
                {
                    name: 'Staffing Solutions',
                    path: '/services/staffing-solutions',
                    icon: <FiBriefcase />,
                    desc: 'Agile contingent and permanent workforce solutions.'
                },
                {
                    name: 'Outplacement',
                    path: '/services/outplacement',
                    icon: <FiHeart />,
                    desc: 'Compassionate career transition support for employees.'
                },
            ]
        },
        { name: 'Blog', path: '/blog' },
        { name: 'Career', path: '/career' },
        { name: 'Contact Us', path: '/contact' },
    ];

    return (
        <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
            <div className="container">
                <div className="navbar-content">
                    {/* Logo */}
                    <div className="navbar-logo">
                        <Link to="/" className="logo-wrapper">
                            <img
                                src="/tata.png"
                                alt="T"
                                className="logo-image"
                            />
                            <span className="logo-text">Techmorph Solution</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="navbar-links">
                        {navLinks.map((link) => (
                            link.dropdown ? (
                                <div
                                    key={link.name}
                                    className="navbar-dropdown"
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <button className="navbar-dropdown-toggle">
                                        {link.name}
                                        <FiChevronDown style={{ marginLeft: '0.25rem' }} />
                                    </button>
                                    {isServicesOpen && (
                                        <div className="navbar-dropdown-menu">
                                            <div className="dropdown-grid">
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        to={item.path}
                                                        className="navbar-dropdown-item"
                                                        onClick={() => {
                                                            setIsServicesOpen(false);
                                                            document.body.style.cursor = 'wait';
                                                        }}
                                                    >
                                                        <div className="dropdown-item-icon">{item.icon}</div>
                                                        <div className="dropdown-item-content">
                                                            <div className="dropdown-item-title">{item.name}</div>
                                                            <div className="dropdown-item-desc">{item.desc}</div>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={location.pathname === link.path ? 'active' : ''}
                                    onClick={() => {
                                        document.body.style.cursor = 'wait';
                                    }}
                                >
                                    {link.name}
                                </Link>
                            )
                        ))}
                    </div>

                    {/* Right side - Phone & CTA */}
                    <div className="navbar-actions">
                        <Link to="/contact" className="btn btn-primary">
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="navbar-mobile-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="navbar-mobile-menu"
                >
                    {navLinks.map((link) => (
                        link.dropdown ? (
                            <div key={link.name} className="navbar-mobile-dropdown">
                                <button
                                    className="navbar-mobile-dropdown-toggle"
                                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                                >
                                    {link.name}
                                    <FiChevronDown className={isMobileServicesOpen ? 'rotate' : ''} />
                                </button>
                                {isMobileServicesOpen && (
                                    <div className="navbar-mobile-dropdown-items">
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.name}
                                                to={item.path}
                                                onClick={() => {
                                                    setIsMobileMenuOpen(false);
                                                    setIsMobileServicesOpen(false);
                                                }}
                                                className="navbar-mobile-dropdown-item"
                                            >
                                                <span className="mobile-item-icon">{item.icon}</span>
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={location.pathname === link.path ? 'active' : ''}
                            >
                                {link.name}
                            </Link>
                        )
                    ))}
                    <Link
                        to="/contact"
                        className="btn btn-primary"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Get Started
                    </Link>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
