import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiFileText, FiUsers, FiBriefcase, FiTrendingUp, FiAward, FiTarget } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './CareerSupport.css';

const CareerSupport = () => {
    const services = [
        {
            icon: <FiFileText />,
            number: '01',
            title: 'Resume Optimization',
            description: 'Professional resume review and optimization to stand out in the competitive US IT market with ATS-friendly formatting.'
        },
        {
            icon: <FiUsers />,
            number: '02',
            title: 'Interview Preparation',
            description: 'Mock interviews and coaching to help you ace technical and behavioral rounds with confidence.'
        },
        {
            icon: <FiBriefcase />,
            number: '03',
            title: 'Job Matching',
            description: 'Connect with opportunities that align with your skills, experience, and career goals in Java, .NET, Cloud, DevOps, and QA.'
        },
        {
            icon: <FiTrendingUp />,
            number: '04',
            title: 'Career Coaching',
            description: 'Ongoing guidance to help you navigate your career path successfully and achieve long-term growth.'
        },
        {
            icon: <FiAward />,
            number: '05',
            title: 'Skill Development',
            description: 'Guidance on in-demand skills and certifications to boost your marketability in the US IT sector.'
        },
        {
            icon: <FiTarget />,
            number: '06',
            title: 'Contract Placement',
            description: 'Access to high-value contract and project-based roles across the USA with competitive compensation.'
        }
    ];

    return (
        <>
            <Navbar />
            <div className="career-support-page">
                <section className="cs-hero">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="cs-hero-content"
                        >
                            <h1>Career Support Services</h1>
                            <p className="hero-subtitle">Stop Waiting. Start Connecting.</p>
                            <p className="hero-description">
                                Personalized career guidance for IT professionals seeking high-value opportunities
                                in the US market. We specialize in Java, .NET, Cloud, DevOps, QA, and more.
                            </p>
                            <div className="hero-highlights">
                                <div className="highlight-item">
                                    <span className="highlight-icon">✓</span>
                                    <span>7,000+ Placements</span>
                                </div>
                                <div className="highlight-item">
                                    <span className="highlight-icon">✓</span>
                                    <span>US Market Expertise</span>
                                </div>
                                <div className="highlight-item">
                                    <span className="highlight-icon">✓</span>
                                    <span>24/7 Support</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="cs-services">
                    <div className="container">
                        <h2 className="section-title">How We Support Your Career</h2>
                        <p className="section-subtitle">
                            Comprehensive career support services designed for IT professionals
                        </p>
                        <div className="services-grid">
                            {services.map((service, index) => (
                                <motion.div
                                    key={service.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="service-item"
                                >
                                    <div className="service-icon">{service.icon}</div>
                                    <div className="service-number">{service.number}</div>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="cs-specializations">
                    <div className="container">
                        <h2 className="section-title">Our Specializations</h2>
                        <div className="specializations-grid">
                            <div className="spec-item">
                                <h3>Java Development</h3>
                                <p>Spring Boot, Microservices, J2EE</p>
                            </div>
                            <div className="spec-item">
                                <h3>.NET Development</h3>
                                <p>C#, ASP.NET, .NET Core</p>
                            </div>
                            <div className="spec-item">
                                <h3>Cloud Technologies</h3>
                                <p>AWS, Azure, GCP</p>
                            </div>
                            <div className="spec-item">
                                <h3>DevOps</h3>
                                <p>CI/CD, Docker, Kubernetes</p>
                            </div>
                            <div className="spec-item">
                                <h3>QA & Testing</h3>
                                <p>Automation, Selenium, API Testing</p>
                            </div>
                            <div className="spec-item">
                                <h3>Data Engineering</h3>
                                <p>Big Data, ETL, Analytics</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="cs-cta">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="cta-content"
                        >
                            <h2>Ready to Advance Your IT Career?</h2>
                            <p>Let's connect you with your next opportunity in the US market.</p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Get Started
                            </Link>
                        </motion.div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default CareerSupport;
