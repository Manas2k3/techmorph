import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiUsers, FiTrendingUp, FiTarget, FiClock, FiDollarSign } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './RPOServices.css';

const RPOServices = () => {
    const benefits = [
        {
            icon: <FiCheckCircle />,
            title: 'End-to-End Solutions',
            description: 'From job posting to onboarding, we handle every step of the recruitment process with precision and care.'
        },
        {
            icon: <FiUsers />,
            title: 'Dedicated Team',
            description: 'Expert recruiters who understand your industry, culture, and unique hiring challenges.'
        },
        {
            icon: <FiTrendingUp />,
            title: 'Scalable Solutions',
            description: 'Flexible services that grow with your hiring needs, from startups to enterprises.'
        },
        {
            icon: <FiTarget />,
            title: 'Data-Driven Approach',
            description: 'Advanced analytics and reporting for informed decision-making and continuous improvement.'
        },
        {
            icon: <FiClock />,
            title: '24/7 Support',
            description: 'Round-the-clock recruitment operations across USA, UK, and India time zones.'
        },
        {
            icon: <FiDollarSign />,
            title: 'Cost Effective',
            description: 'Reduce recruitment costs by up to 40% while improving quality of hire.'
        }
    ];

    return (
        <>
            <Navbar />
            <div className="rpo-page">
                <section className="rpo-hero">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="rpo-hero-content"
                        >
                            <h1>RPO Services</h1>
                            <p className="hero-subtitle">Your Hiring Goals, Accelerated</p>
                            <p className="hero-description">
                                Strategic recruitment process outsourcing designed to help USA & UK organizations
                                build high-performing teams faster and more cost-effectively.
                            </p>
                            <div className="hero-stats">
                                <div className="stat-item">
                                    <span className="stat-number">85%+</span>
                                    <span className="stat-label">Placement Success</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">500+</span>
                                    <span className="stat-label">Organizations Served</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">40%</span>
                                    <span className="stat-label">Cost Reduction</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="rpo-benefits">
                    <div className="container">
                        <h2 className="section-title">Why Choose Our RPO Services?</h2>
                        <p className="section-subtitle">
                            Transform your talent acquisition with our comprehensive recruitment solutions
                        </p>
                        <div className="benefits-grid">
                            {benefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="benefit-card"
                                >
                                    <div className="benefit-icon">{benefit.icon}</div>
                                    <h3>{benefit.title}</h3>
                                    <p>{benefit.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="rpo-process">
                    <div className="container">
                        <h2 className="section-title">Our RPO Process</h2>
                        <div className="process-grid">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="process-step"
                            >
                                <div className="step-number">01</div>
                                <h3>Discovery & Strategy</h3>
                                <p>We analyze your hiring needs, company culture, and talent acquisition goals.</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="process-step"
                            >
                                <div className="step-number">02</div>
                                <h3>Sourcing & Screening</h3>
                                <p>Our expert team sources, screens, and qualifies top candidates for your roles.</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="process-step"
                            >
                                <div className="step-number">03</div>
                                <h3>Interview & Selection</h3>
                                <p>We coordinate interviews and provide detailed candidate assessments.</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="process-step"
                            >
                                <div className="step-number">04</div>
                                <h3>Onboarding & Support</h3>
                                <p>Seamless onboarding and continuous support for long-term success.</p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <section className="rpo-cta">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="cta-content"
                        >
                            <h2>Ready to Transform Your Hiring Process?</h2>
                            <p>Let's discuss how our RPO services can help you build stronger teams.</p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Get Started Today
                            </Link>
                        </motion.div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default RPOServices;
