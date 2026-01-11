import React from 'react';
import { motion } from 'framer-motion';
import './MoreThanRecruitment.css';

const MoreThanRecruitment = () => {
    return (
        <section className="more-than-recruitment">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="more-content"
                >
                    <h2 className="more-title">
                        Who We Are – <span className="text-gradient">More Than Recruitment.</span>
                        <br />
                        We're Your Growth Partner.
                    </h2>

                    <p className="more-description">
                        TechMorph Solution is a global RPO and talent placement company helping organizations hire skilled IT professionals while supporting candidates across the United States, Canada, United Kingdom, Singapore, India, Germany, Australia, and New Zealand.
                    </p>

                    <p className="more-description">
                        Our philosophy is simple yet powerful: <strong>Every hire matters. Every career counts.
                            Every recruitment process is personal.</strong>
                    </p>

                    <div className="more-values">
                        <div className="value-item">
                            <div className="value-icon">🎯</div>
                            <h3>Strategic Focus</h3>
                            <p>Data-driven recruitment solutions tailored to your unique needs</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon">🤝</div>
                            <h3>Partnership Approach</h3>
                            <p>We're not just vendors—we're your dedicated growth partners</p>
                        </div>
                        <div className="value-item">
                            <div className="value-icon">🌍</div>
                            <h3>Global Reach</h3>
                            <p>Multi-market expertise spanning USA, UK, and India</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default MoreThanRecruitment;
