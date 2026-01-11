import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiUsers, FiTarget, FiTrendingUp } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './RecruitmentInterview.css';

const RecruitmentInterview = () => {
    const services = [
        {
            icon: <FiUsers />,
            title: 'Precision Talent Sourcing',
            description: 'We utilize advanced AI-driven search methodologies to identify top-tier talent that aligns with your specific technical and cultural requirements.'
        },
        {
            icon: <FiTarget />,
            title: 'Strategic Interview Frameworks',
            description: 'Custom-designed interview processes that validate core competencies and cultural synergy, ensuring a perfect long-term fit.'
        },
        {
            icon: <FiCheckCircle />,
            title: 'Comprehensive Compliance',
            description: 'Standardized assessment protocols that ensure legal compliance and objective evaluation across every recruitment cycle.'
        },
        {
            icon: <FiTrendingUp />,
            title: 'Velocity-Driven Hiring',
            description: 'Optimized pipelines that significantly reduce time-to-hire without compromising the quality of the candidate selection.'
        }
    ];

    const process = [
        {
            step: 'Phase 1',
            title: 'Strategic Alignment',
            description: 'We conduct a deep-dive analysis of your organizational ecosystem and specific role objectives.'
        },
        {
            step: 'Phase 2',
            title: 'Intelligence-Led Sourcing',
            description: 'Leveraging global databases and localized talent networks to surface elite candidates.'
        },
        {
            step: 'Phase 3',
            title: 'Multistage Validation',
            description: 'Rigorous technical and behavioral screening to distill the pool to only the most exceptional talent.'
        },
        {
            step: 'Phase 4',
            title: 'Optimized Interviewing',
            description: 'White-glove coordination of structured interviews with real-time feedback loops.'
        },
        {
            step: 'Phase 5',
            title: 'Synergy & Onboarding',
            description: 'Supportive negotiation and integration to ensure immediate impact and high retention.'
        }
    ];

    const benefits = [
        '50% reduction in recruitment friction',
        'Access to the hidden 10% of elite passive talent',
        'Structured bias-free evaluation systems',
        'High-fidelity candidate assessment dossiers',
        'Industry-leading retention rates',
        'Dedicated Senior Recruitment Partner',
        'Global regulatory compliance assurance',
        'Post-placement integration strategy'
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
                            <p className="hero-subtitle">Optimize Your Hiring</p>
                            <h1>Recruitment & Interview Process</h1>
                            <p className="hero-description">
                                Streamline your hiring journey with our comprehensive recruitment solutions.
                                We connect you with top-tier talent through efficient and effective interview systems.
                            </p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Consult An Expert
                            </Link>
                        </motion.div>
                    </div>
                </section>

                <section className="services-overview">
                    <div className="container">
                        <h2 className="section-title">Our Recruitment Services</h2>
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

                <section className="process-section">
                    <div className="container">
                        <h2 className="section-title">Our Recruitment Process</h2>
                        <p className="section-subtitle">
                            A proven 5-step methodology that delivers exceptional hiring results
                        </p>
                        <div className="process-timeline">
                            {process.map((item, index) => (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 }}
                                    className="process-item"
                                >
                                    <div className="process-step">{item.step}</div>
                                    <div className="process-content">
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="benefits-section">
                    <div className="container">
                        <h2 className="section-title">Why Choose Our Recruitment Services?</h2>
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
                            <h2>Ready to Transform Your Hiring Process?</h2>
                            <p>Let's discuss how our recruitment services can help you build your dream team.</p>
                            <div className="cta-buttons">
                                <Link to="/contact" className="btn btn-primary btn-large">
                                    Get Started
                                </Link>
                                <Link to="/about" className="btn btn-secondary btn-large">
                                    Learn More About Us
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

export default RecruitmentInterview;
