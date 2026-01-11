import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiCompass, FiTarget, FiTrendingUp, FiAward } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './RecruitmentInterview.css';

const CareerGuidance = () => {
    const services = [
        {
            icon: <FiCompass />,
            title: 'Multidimensional Career Mapping',
            description: 'We develop long-form professional roadmaps that align your personal ambition with evolving global market demands.'
        },
        {
            icon: <FiTarget />,
            title: 'Competitive Gap Synthesis',
            description: 'A deep-dive analysis of your current skillset against the requirements of elite global roles.'
        },
        {
            icon: <FiTrendingUp />,
            title: 'Market Intelligence Insights',
            description: 'Proprietary data on salary benchmarks, emerging sectors, and the "hidden" job market transitions.'
        },
        {
            icon: <FiAward />,
            title: 'Identity & Brand Architecture',
            description: 'Building a high-impact professional narrative that resonates with executive search firms and global recruiters.'
        }
    ];

    const guidanceAreas = [
        'Executive pivot strategies',
        'Narrative-driven CV & LinkedIn architecture',
        'Complex negotiation frameworks',
        'Global mobility and relocation logic',
        'High-net-worth networking protocols',
        'Sector-specific transition analytics',
        'Work-life integration modeling',
        'Board-level presence advisor',
        'Upskilling for AI-driven markets',
        'Algorithmic job search strategies',
        'Personal professional SWOT analysis',
        'Long-horizon legacy planning'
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
                            <p className="hero-subtitle">Plan Your Path</p>
                            <h1>Career Guidance</h1>
                            <p className="hero-description">
                                Professional guidance and strategic advice to help you navigate your career journey.
                                We provide the tools and insights required for successful professional evolution.
                            </p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Blueprint Your Future
                            </Link>
                        </motion.div>
                    </div>
                </section>

                <section className="services-overview">
                    <div className="container">
                        <h2 className="section-title">Our Career Guidance Services</h2>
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
                        <h2 className="section-title">What We Help You With</h2>
                        <div className="benefits-grid">
                            {guidanceAreas.map((area, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="benefit-item"
                                >
                                    <FiCheckCircle className="benefit-icon" />
                                    <span>{area}</span>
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
                            <h2>Ready to Take Control of Your Career?</h2>
                            <p>Get personalized guidance from our experienced career consultants.</p>
                            <div className="cta-buttons">
                                <Link to="/contact" className="btn btn-primary btn-large">
                                    Book Your Session
                                </Link>
                                <Link to="/blog" className="btn btn-secondary btn-large">
                                    Read Career Tips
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

export default CareerGuidance;
