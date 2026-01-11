import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiUsers, FiClock, FiAward, FiShield } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './RecruitmentInterview.css';

const StaffingSolutions = () => {
    const services = [
        {
            icon: <FiUsers />,
            title: 'Agile Contingent Workforce',
            description: 'Hyper-flexible staffing models designed for rapid project scaling and seasonal volatility.'
        },
        {
            icon: <FiClock />,
            title: 'Project-Based Deployment',
            description: 'Mission-critical specialists deployed for fixed-term initiatives with measurable output guarantees.'
        },
        {
            icon: <FiAward />,
            title: 'Direct-Hire Excellence',
            description: 'Building the core of your organization with pre-vetted, high-impact permanent talent.'
        },
        {
            icon: <FiShield />,
            title: 'EOR & Payroll Compliance',
            description: 'Global Employer of Record and payroll solutions that mitigate risk and ensure cross-border compliance.'
        }
    ];

    const industries = [
        'Fintech & Digital Banking',
        'Biotech & Life Sciences',
        'Renewable Energy Systems',
        'Advanced Manufacturing',
        'Global Retail Logistics',
        'Hyperscale Telecoms',
        'Professional Legal Services',
        'Aerospace & Defense',
        'E-commerce Infrastructure',
        'EdTech Development',
        'Luxury Hospitality',
        'Public Sector Resilience'
    ];

    const benefits = [
        'Proprietary talent pool of 500k+ experts',
        'Integrated AI-driven vetting systems',
        '99.9% compliance & risk mitigation',
        'Sub-48-hour deployment capability',
        'Variable cost-efficiency models',
        'Hyper-localized market expertise',
        'Transparent workforce performance data',
        'Global mobility and EOR support'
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
                            <p className="hero-subtitle">Flexible Workforce</p>
                            <h1>Staffing Solutions</h1>
                            <p className="hero-description">
                                Reliable and scalable staffing solutions to help your organization grow.
                                We provide high-impact talent for temporary and permanent mandates.
                            </p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Architect Your Workforce
                            </Link>
                        </motion.div>
                    </div>
                </section>

                <section className="services-overview">
                    <div className="container">
                        <h2 className="section-title">Our Staffing Services</h2>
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
                        <h2 className="section-title">Industries We Serve</h2>
                        <div className="benefits-grid">
                            {industries.map((industry, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="benefit-item"
                                >
                                    <FiCheckCircle className="benefit-icon" />
                                    <span>{industry}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="process-section">
                    <div className="container">
                        <h2 className="section-title">Why Choose Our Staffing Solutions?</h2>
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
                            <h2>Ready to Optimize Your Workforce?</h2>
                            <p>Let's discuss how our staffing solutions can support your business growth.</p>
                            <div className="cta-buttons">
                                <Link to="/contact" className="btn btn-primary btn-large">
                                    Get Started
                                </Link>
                                <Link to="/services/rpo" className="btn btn-secondary btn-large">
                                    Explore RPO Services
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

export default StaffingSolutions;
