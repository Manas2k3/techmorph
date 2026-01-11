import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './About.css';

const About = () => {
    return (
        <>
            <Navbar />
            <div className="about-page">
                {/* Hero */}
                <section className="about-hero">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="about-hero-content"
                        >
                            <h1>People, Potential, Partnership</h1>
                            <p>We are Techmorph Solution - a specialized Recruitment Process Outsourcing (RPO) and Career Support Services company.</p>
                        </motion.div>
                    </div>
                </section>

                {/* Who We Are */}
                <section className="who-we-are">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="content-block"
                        >
                            <p className="large-text">
                                But we see ourselves as something more: we are <strong>architects of opportunity</strong> and <strong>masters of talent acquisition</strong>.
                            </p>
                            <p>
                                For businesses in the USA and UK, we build high-performing teams through strategic recruitment solutions
                                that drive sustainable growth. For skilled professionals worldwide, our career support services pave the
                                way for long-term success.
                            </p>
                            <p>
                                Founded in 2021, Techmorph Solution operates with a truly global recruitment footprint. With strategic centers in
                                India and the USA, and strengthened operational capabilities across the UK, we blend deep local market
                                expertise with the power of 24/7 workforce management operations.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Mission */}
                <section className="mission-section">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mission-content"
                        >
                            <h2>Our Mission</h2>
                            <p>
                                To empower organizations with strategic recruitment solutions and professionals with career support
                                services that create lasting impact - transforming talent acquisition into a competitive advantage
                                and career aspirations into reality.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Journey Timeline */}
                <section className="journey-section">
                    <div className="container">
                        <h2 className="section-title">Building Excellence Through Innovation</h2>
                        <div className="timeline">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="timeline-item"
                            >
                                <div className="timeline-content">
                                    <h3>The Beginning</h3>
                                    <p>
                                        Started with a vision to transform recruitment solutions - making talent acquisition more human,
                                        more strategic, and more impactful through innovative RPO services.
                                    </p>
                                </div>
                                <div className="timeline-marker">1</div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="timeline-item"
                            >
                                <div className="timeline-marker">2</div>
                                <div className="timeline-content">
                                    <h3>Momentum Builds</h3>
                                    <p>
                                        Crossed 100 successful placements and established our reputation for quality recruitment process
                                        outsourcing and reliable career support services.
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="timeline-item"
                            >
                                <div className="timeline-content">
                                    <h3>Going Global</h3>
                                    <p>
                                        Expanded recruitment solutions to USA and UK markets, bringing our client-first RPO approach and
                                        talent acquisition expertise to international audiences.
                                    </p>
                                </div>
                                <div className="timeline-marker">3</div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="timeline-item"
                            >
                                <div className="timeline-marker">4</div>
                                <div className="timeline-content">
                                    <h3>Scaling Impact</h3>
                                    <p>
                                        Served 500+ organizations worldwide with recruitment process outsourcing and placed thousands of
                                        professionals through comprehensive career support services.
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="timeline-item"
                            >
                                <div className="timeline-content">
                                    <h3>Onward & Upward</h3>
                                    <p>
                                        Placed over 7,000+ professionals with our career support programs and continue to redefine excellence
                                        in recruitment and talent acquisition.
                                    </p>
                                </div>
                                <div className="timeline-marker">5</div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="values-section">
                    <div className="container">
                        <h2 className="section-title">Core Values That Drive Us</h2>
                        <div className="values-grid">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="value-card"
                            >
                                <h3>Integrity</h3>
                                <p>Transparency and honesty in every recruitment partnership and career support interaction.</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="value-card"
                            >
                                <h3>Excellence</h3>
                                <p>Delivering superior RPO services and talent acquisition solutions that exceed expectations.</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="value-card"
                            >
                                <h3>Commitment</h3>
                                <p>Dedicated to your recruitment success and career growth, every step of the way.</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="value-card"
                            >
                                <h3>Innovation</h3>
                                <p>Leveraging cutting-edge recruitment technology and talent acquisition strategies.</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="value-card"
                            >
                                <h3>Empowerment</h3>
                                <p>Enabling organizations and professionals to reach their full potential through our services.</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="value-card"
                            >
                                <h3>Global Excellence</h3>
                                <p>World-class recruitment solutions with local market expertise across USA, UK, and India.</p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="about-cta">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="cta-content"
                        >
                            <h2>Ready to Experience the Techmorph Solution Difference?</h2>
                            <p>Let's discuss how our recruitment solutions can help you achieve your goals.</p>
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

export default About;
