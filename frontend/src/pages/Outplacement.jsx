import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiHeart, FiFileText, FiTrendingUp, FiUsers } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './RecruitmentInterview.css';

const OutplacementService = () => {
    const services = [
        {
            icon: <FiHeart />,
            title: 'Dignified Transition Advisory',
            description: 'Compassionate, 1:1 strategic support for departing employees, ensuring they feel valued and empowered for their next chapter.'
        },
        {
            icon: <FiFileText />,
            title: 'Executive Portfolio Architecture',
            description: 'Transitioning clinical or technical experience into high-impact resumes and digital professional personas.'
        },
        {
            icon: <FiUsers />,
            title: 'Proactive Market Re-entry',
            description: 'Direct introductions to our client network and specialized search support to shorten the transition interval.'
        },
        {
            icon: <FiTrendingUp />,
            title: 'Psychology of Change',
            description: 'Coaching focused on resilience, mindset shift, and the psychological navigation of career evolution.'
        }
    ];

    const programFeatures = [
        'Strategic 1:1 career re-mapping',
        'Narrative-driven personal branding',
        'Executive CV & cover letter synthesis',
        'High-fidelity LinkedIn optimization',
        'Live simulation interview coaching',
        'Targeted search firm introductions',
        'Complex salary negotiation advisory',
        'Continuous emotional resilience support',
        'Proprietary access to high-tier job boards',
        'Skills diagnostic & upskilling pathways',
        'Personal value proposition workshops',
        'Uncapped support until successful placement'
    ];

    const benefits = [
        'Protect brand equity during downsizing',
        'Mitigate legal and UI liability risks',
        'Maintain high morale for remaining staff',
        'Reinforce your CSR legacy',
        'Elevate employer-of-choice reputation',
        'Reduce average re-employment time by 40%',
        'Scalable solutions for teams or individuals',
        'Real-time transition data for HR partners'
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
                            <p className="hero-subtitle">Supportive Transitions</p>
                            <h1>Outplacement Services</h1>
                            <p className="hero-description">
                                Compassionate and strategic support for employees in transition.
                                We help individuals navigate career changes with dignity and confidence.
                            </p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Partner With Us
                            </Link>
                        </motion.div>
                    </div>
                </section>

                <section className="services-overview">
                    <div className="container">
                        <h2 className="section-title">Our Outplacement Services</h2>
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
                        <h2 className="section-title">Program Features</h2>
                        <div className="benefits-grid">
                            {programFeatures.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="benefit-item"
                                >
                                    <FiCheckCircle className="benefit-icon" />
                                    <span>{feature}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="process-section">
                    <div className="container">
                        <h2 className="section-title">Benefits for Employers</h2>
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
                            <h2>Support Your Team Through Transitions</h2>
                            <p>Provide departing employees with the resources they need for a successful career transition.</p>
                            <div className="cta-buttons">
                                <Link to="/contact" className="btn btn-primary btn-large">
                                    Request Information
                                </Link>
                                <Link to="/about" className="btn btn-secondary btn-large">
                                    About Our Approach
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

export default OutplacementService;
