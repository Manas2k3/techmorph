import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiTarget, FiTrendingUp, FiAward, FiBriefcase } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './RecruitmentInterview.css';

const CareerCoaching = () => {
    const services = [
        {
            icon: <FiTarget />,
            title: 'Elite Executive Coaching',
            description: 'Bespoke one-on-one sessions focused on developing board-level presence, emotional intelligence, and strategic influence.'
        },
        {
            icon: <FiTrendingUp />,
            title: 'High-Performance Coaching',
            description: 'Cognitive and behavioral strategies designed to optimize daily professional performance and mental resilience.'
        },
        {
            icon: <FiBriefcase />,
            title: 'Leadership Transition Lab',
            description: 'Structured support for moving into C-Suite or Senior VP roles, focusing on the first 90 days of impact.'
        },
        {
            icon: <FiAward />,
            title: 'Organizational Psychology',
            description: 'Applying deep behavioral science to help you navigate complex organizational cultures and lead teams effectively.'
        }
    ];

    const coachingPrograms = [
        {
            title: 'C-Suite Accelerator',
            duration: '90 Days',
            description: 'Rapid-impact coaching for executives stepping into new leadership mandates.'
        },
        {
            title: 'Boardroom Presence',
            duration: '6 Months',
            description: 'Long-horizon development of strategic influence and high-stakes communication.'
        },
        {
            title: 'Legacy Leadership',
            duration: 'Continuous',
            description: 'Ongoing advisory for established leaders focused on cultural and organizational legacy.'
        }
    ];

    const benefits = [
        'Proprietary leadership assessment audits',
        'Direct access to senior executive mentors',
        'Confidential high-stakes advisory',
        'Biometric-backed performance tracking',
        'Exclusive executive network access',
        'Advanced negotiation simulation',
        'Public presence and speech coaching',
        'Ongoing cultural impact monitoring'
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
                            <p className="hero-subtitle">Achieve Your Potential</p>
                            <h1>Career Coaching</h1>
                            <p className="hero-description">
                                Expert coaching sessions designed to enhance your professional performance
                                and help you achieve your most ambitious career goals.
                            </p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Secure Your Coach
                            </Link>
                        </motion.div>
                    </div>
                </section>

                <section className="services-overview">
                    <div className="container">
                        <h2 className="section-title">Our Coaching Services</h2>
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
                        <h2 className="section-title">Coaching Programs</h2>
                        <div className="process-timeline">
                            {coachingPrograms.map((program, index) => (
                                <motion.div
                                    key={program.title}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 }}
                                    className="process-item"
                                >
                                    <div className="process-step">{program.duration}</div>
                                    <div className="process-content">
                                        <h3>{program.title}</h3>
                                        <p>{program.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="benefits-section">
                    <div className="container">
                        <h2 className="section-title">What You Get</h2>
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
                            <h2>Invest in Your Professional Growth</h2>
                            <p>Partner with a dedicated coach who's committed to your success.</p>
                            <div className="cta-buttons">
                                <Link to="/contact" className="btn btn-primary btn-large">
                                    Schedule Free Consultation
                                </Link>
                                <Link to="/about" className="btn btn-secondary btn-large">
                                    Meet Our Coaches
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

export default CareerCoaching;
