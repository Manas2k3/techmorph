import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiCheckCircle,
    FiTarget,
    FiTrendingUp,
    FiAward,
    FiCode,
    FiUsers
} from 'react-icons/fi';
import './ServicesSection.css';

const ServicesSection = () => {
    const [activeTab, setActiveTab] = useState('organizations');

    const services = {
        organizations: [
            {
                icon: <FiCheckCircle />,
                title: 'RPO Services',
                description:
                    'End-to-end recruitment process outsourcing tailored to your business needs, ensuring quality hires at scale.',
                features: ['Talent Acquisition', 'Employer Branding', 'Onboarding Support'],
            },
            {
                icon: <FiTarget />,
                title: 'Strategic Consulting',
                description:
                    'Expert guidance on workforce planning, talent strategy, and organizational development for sustainable growth.',
                features: ['Workforce Planning', 'Talent Strategy', 'Process Optimization'],
            },
            {
                icon: <FiTrendingUp />,
                title: 'Technology Solutions',
                description:
                    'Cutting-edge recruitment technology and tools to streamline your hiring process and improve candidate experience.',
                features: ['ATS Integration', 'Analytics Dashboard', 'Automation Tools'],
            },
        ],
        professionals: [
            {
                icon: <FiCode />,
                title: 'Career Support',
                description:
                    'Comprehensive career guidance and support to help IT professionals navigate their career journey successfully.',
                features: ['Resume Building', 'Interview Prep', 'Career Coaching'],
            },
            {
                icon: <FiUsers />,
                title: 'Job Placement',
                description:
                    'Connect with top employers across the United States, Canada, United Kingdom, Singapore, India, Germany, Australia, and New Zealand through our extensive network and personalized talent matching.',
                features: ['Job Matching', 'Employer Network', 'Placement Support'],
            },
            {
                icon: <FiAward />,
                title: 'Skill Development',
                description:
                    'Access to training programs and resources to enhance your technical skills and stay competitive in the market.',
                features: ['Training Programs', 'Certifications', 'Skill Assessment'],
            },
        ],
    };

    return (
        <section id="services" className="services-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="services-header"
                >
                    <h2 className="services-title">Two Specialized Service Lines</h2>
                    <p className="services-description">
                        Tailored solutions for organizations seeking talent and professionals
                        advancing their careers.
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="services-tabs-container">
                    <div className="services-tabs">
                        <button
                            onClick={() => setActiveTab('organizations')}
                            className={`services-tab ${activeTab === 'organizations' ? 'active' : ''}`}
                        >
                            For Organizations
                        </button>
                        <button
                            onClick={() => setActiveTab('professionals')}
                            className={`services-tab ${activeTab === 'professionals' ? 'active' : ''}`}
                        >
                            For IT Professionals
                        </button>
                    </div>
                </div>

                {/* Cards */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="services-grid"
                    >
                        {services[activeTab].map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="service-card"
                                style={{ color: '#000' }}
                            >
                                <div
                                    className="service-icon-wrapper"
                                    style={{ color: '#000' }}
                                >
                                    {service.icon}
                                </div>

                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-description">{service.description}</p>

                                <ul className="service-features">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <span className="feature-dot"></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default ServicesSection;
