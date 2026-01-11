import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Career.css';

const Career = () => {
    const openPositions = [
        {
            title: 'Recruitment Consultant',
            description: 'Help clients build exceptional teams through talent acquisition and support professionals in advancing their careers with our recruitment services.'
        },
        {
            title: 'RPO Specialist',
            description: 'Manage end-to-end recruitment processes and talent acquisition for our U.S.-based clients through comprehensive RPO services.'
        },
        {
            title: 'Career Support Specialist',
            description: 'Guide IT professionals through the U.S. contract market and help them land their next role using career support services and bench sales expertise.'
        },
        {
            title: 'Talent Acquisition Manager',
            description: 'Lead recruitment strategy for our UK clients and mentor junior team members in talent acquisition and RPO services.'
        }
    ];

    const benefits = [
        {
            title: 'Grow With Us',
            description: 'Continuous learning opportunities and clear career progression paths in recruitment and talent acquisition.'
        },
        {
            title: 'Global Team, Unified Mission',
            description: 'Work with talented professionals across India, USA, and UK markets on meaningful recruitment projects.'
        },
        {
            title: 'Work-Life Balance',
            description: 'Flexible work arrangements and supportive environment that values your well-being.'
        },
        {
            title: 'Make an Impact',
            description: 'Transform lives through recruitment - help organizations build teams and professionals advance careers.'
        },
        {
            title: 'Clear Career Progression',
            description: 'Transparent growth paths with regular performance reviews and promotion opportunities.'
        },
        {
            title: 'Cutting-Edge Tools',
            description: 'Access to the latest recruitment technology and talent acquisition platforms.'
        }
    ];

    return (
        <>
            <Navbar />
            <div className="career-page">
                <section className="career-hero">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="career-hero-content"
                        >
                            <h1>Build Your Career With Techmorph Solution</h1>
                            <p>We're building a workplace where talent acquisition professionals can thrive and make a real impact in people's careers.</p>
                        </motion.div>
                    </div>
                </section>

                <section className="why-work">
                    <div className="container">
                        <h2 className="section-title">Why Work at Techmorph Solution?</h2>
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
                                    <h3>{benefit.title}</h3>
                                    <p>{benefit.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="core-values">
                    <div className="container">
                        <h2 className="section-title">Our Core Values</h2>
                        <div className="values-grid-career">
                            <div className="value-item">
                                <h3>Integrity</h3>
                                <p>Transparency and honesty in every recruitment partnership and career support interaction.</p>
                            </div>
                            <div className="value-item">
                                <h3>Excellence</h3>
                                <p>Delivering superior RPO services and talent acquisition solutions that exceed expectations.</p>
                            </div>
                            <div className="value-item">
                                <h3>Commitment</h3>
                                <p>Dedicated to your recruitment success and career growth, every step of the way.</p>
                            </div>
                            <div className="value-item">
                                <h3>Innovation</h3>
                                <p>Leveraging cutting-edge recruitment technology and talent acquisition strategies.</p>
                            </div>
                            <div className="value-item">
                                <h3>Empowerment</h3>
                                <p>Enabling organizations and professionals to reach their full potential through our services.</p>
                            </div>
                            <div className="value-item">
                                <h3>Global Excellence</h3>
                                <p>World-class recruitment solutions with local market expertise across USA, UK, and India.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="open-positions">
                    <div className="container">
                        <h2 className="section-title">Open Positions</h2>
                        <div className="positions-grid">
                            {openPositions.map((position, index) => (
                                <motion.div
                                    key={position.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="position-card"
                                >
                                    <h3>{position.title}</h3>
                                    <p>{position.description}</p>
                                    <Link to={`/career/apply?position=${encodeURIComponent(position.title)}`} className="btn btn-secondary">
                                        Apply Now
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="custom-role"
                        >
                            <h3>Don't See the Right Role?</h3>
                            <p>
                                We're always interested in hearing from talented professionals passionate about recruitment and
                                career development. Send us your resume and let us know how you'd like to contribute to Techmorph Solution's
                                talent acquisition mission.
                            </p>
                            <Link to="/contact" className="btn btn-primary">
                                Contact Our HR Team
                            </Link>
                        </motion.div>
                    </div>
                </section>

                <section className="career-cta">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="cta-content"
                        >
                            <h2>Ready to Join the Techmorph Solution Team?</h2>
                            <p>Take the next step in your recruitment career and make a real impact.</p>
                            <button
                                onClick={() => {
                                    const element = document.querySelector('.open-positions');
                                    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }}
                                className="btn btn-primary btn-large"
                            >
                                View Open Positions
                            </button>
                        </motion.div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default Career;
