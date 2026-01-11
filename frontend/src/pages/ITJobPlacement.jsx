import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiCode, FiBriefcase, FiTrendingUp, FiUsers } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './RecruitmentInterview.css';

const ITJobPlacement = () => {
    const services = [
        {
            icon: <FiCode />,
            title: 'Full-Stack Ecosystems',
            description: 'Expert placement across modern tech stacks—from Next.js and Go to legacy transition engineering.'
        },
        {
            icon: <FiBriefcase />,
            title: 'Strategic Vertical Placements',
            description: 'Connecting top-tier engineers with impactful roles in Fintech, Healthtech, and High-Frequency Trading.'
        },
        {
            icon: <FiUsers />,
            title: 'Technical Evaluation Lab',
            description: 'Peer-to-peer technical screening conducted by industry veterans to ensure candidate proficiency.'
        },
        {
            icon: <FiTrendingUp />,
            title: 'CTO & Architecture Advisory',
            description: 'Specialized search for executive technical leadership and mission-critical system architects.'
        }
    ];

    const specializations = [
        'AI & Neural Network Engineering',
        'Cloud Infrastructure & Orchestration',
        'SRE & High-Availability Systems',
        'Quantitative Data Science',
        'Applied Cryptography & Security',
        'Native Mobile Architecture',
        'Distributed Systems Engineering',
        'Technical Product Management',
        'SDET & Automated Intelligence',
        'Edge Computing & IoT',
        'Creative Frontend Architecture',
        'Scalable Data Engineering'
    ];

    const benefits = [
        'Direct access to Tier-1 tech innovators',
        'Proprietary technical vetting process',
        'Market-leading salary negotiation',
        'White-glove interview preparation',
        'Strategic portfolio & CV optimization',
        'Real-time IT market intelligence',
        'Express placement for urgent roles',
        '3-month success-tracking support'
    ];

    return (
        <>
            <Navbar />
            <div className="recruitment-interview-page">
                <section className="service-hero">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="hero-content"
                        >
                            <p className="hero-subtitle">Tech Career Success</p>
                            <h1>IT Job Placement</h1>
                            <p className="hero-description">
                                Specialized placement services for IT professionals across all technical domains.
                                We connect elite engineers with the most ambitious tech companies.
                            </p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Explore Tech Roles
                            </Link>
                        </motion.div>
                    </div>
                </section>

                <section className="services-overview">
                    <div className="container">
                        <h2 className="section-title">Our IT Placement Services</h2>
                        <div className="services-grid">
                            {services.map((service, index) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="service-card"
                                >
                                    <div className="service-icon">{service.icon}</div>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="benefits-section">
                    <div className="container">
                        <h2 className="section-title">IT Specializations We Cover</h2>
                        <div className="benefits-grid">
                            {specializations.map((spec, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="benefit-item"
                                >
                                    <FiCheckCircle className="benefit-icon" />
                                    <span>{spec}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="process-section">
                    <div className="container">
                        <h2 className="section-title">Why Choose Our IT Placement Services?</h2>
                        <div className="benefits-grid">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="benefit-item"
                                >
                                    <FiCheckCircle className="benefit-icon" />
                                    <span>{benefit}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="cta-section">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="cta-content"
                        >
                            <h2>Ready to Advance Your IT Career?</h2>
                            <p>Let's connect you with top IT opportunities that match your expertise.</p>
                            <div className="cta-buttons">
                                <Link to="/contact" className="btn btn-primary btn-large">
                                    Submit Your Resume
                                </Link>
                                <Link to="/career" className="btn btn-secondary btn-large">
                                    View Open Positions
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default ITJobPlacement;
