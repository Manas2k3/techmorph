import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiUser, FiBriefcase, FiMessageSquare, FiCheckCircle } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { submitContactForm } from '../utils/api';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        role: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
            newErrors.email = 'Invalid email address';
        }

        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.role) newErrors.role = 'Please select a role';
        if (!formData.message.trim()) newErrors.message = 'Message is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            await submitContactForm(formData);
            setShowSuccess(true);
            setFormData({
                fullName: '',
                email: '',
                phone: '',
                company: '',
                role: '',
                message: ''
            });
        } catch (err) {
            setErrors({ submit: err.message || 'Something went wrong. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <>
            <Navbar />
            <div className="contact-page">
                <section className="contact-hero">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="contact-hero-content"
                        >
                            <h1>Let's Start a Conversation</h1>
                            <p>Whether you're looking to hire top talent or advance your IT career, we're here to help.</p>
                        </motion.div>
                    </div>
                </section>

                <section className="contact-options">
                    <div className="container">
                        <div className="options-grid">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="option-card"
                            >
                                <h3>For Organizations</h3>
                                <p>Looking to build stronger teams? Let's discuss your hiring needs.</p>
                                <ul>
                                    <li>RPO Solutions</li>
                                    <li>Strategic Consulting</li>
                                    <li>Technology Integration</li>
                                </ul>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="option-card"
                            >
                                <h3>For IT Professionals</h3>
                                <p>Ready to advance your career? We'll guide you to the right opportunities.</p>
                                <ul>
                                    <li>Career Guidance</li>
                                    <li>Job Placement</li>
                                    <li>Skill Development</li>
                                </ul>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <section className="contact-form-section">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="form-wrapper"
                        >
                            <h2>Get in Touch</h2>
                            <p className="form-subtitle">Fill out the form below and we'll get back to you within 24 hours.</p>

                            <form onSubmit={handleSubmit} className="contact-form" noValidate>
                                {errors.submit && <div className="error-banner">{errors.submit}</div>}

                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="fullName"><FiUser /> Full Name *</label>
                                        <input
                                            type="text"
                                            id="fullName"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            className={errors.fullName ? 'is-invalid' : ''}
                                            placeholder="John Doe"
                                            disabled={isSubmitting}
                                        />
                                        {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="email"><FiMail /> Email Address *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={errors.email ? 'is-invalid' : ''}
                                            placeholder="john@example.com"
                                            disabled={isSubmitting}
                                        />
                                        {errors.email && <span className="error-text">{errors.email}</span>}
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="phone"><FiPhone /> Phone Number *</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className={errors.phone ? 'is-invalid' : ''}
                                            placeholder="+1 (234) 567-8900"
                                            disabled={isSubmitting}
                                        />
                                        {errors.phone && <span className="error-text">{errors.phone}</span>}
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="company"><FiBriefcase /> Company/Organization</label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            placeholder="Your Company"
                                            disabled={isSubmitting}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="role">I am *</label>
                                    <select
                                        id="role"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className={errors.role ? 'is-invalid' : ''}
                                        disabled={isSubmitting}
                                    >
                                        <option value="">Select your role</option>
                                        <option value="hiring-manager">Hiring Manager</option>
                                        <option value="hr-professional">HR Professional</option>
                                        <option value="business-owner">Business Owner</option>
                                        <option value="it-professional">IT Professional</option>
                                        <option value="job-seeker">Job Seeker</option>
                                        <option value="other">Other</option>
                                    </select>
                                    {errors.role && <span className="error-text">{errors.role}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message"><FiMessageSquare /> Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={errors.message ? 'is-invalid' : ''}
                                        rows="6"
                                        placeholder="Tell us about your needs or career goals..."
                                        disabled={isSubmitting}
                                    ></textarea>
                                    {errors.message && <span className="error-text">{errors.message}</span>}
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-large"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <span className="loading-spinner"></span>
                                    ) : 'Send Message'}
                                </button>
                            </form>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="contact-info"
                        >
                            <div className="info-card">
                                <FiPhone className="info-icon" />
                                <h3>Phone</h3>
                                <p>Unavailable</p>
                            </div>
                            <div className="info-card">
                                <FiMail className="info-icon" />
                                <h3>Email</h3>
                                <p>contact@techmorphsolution.com</p>
                            </div>
                            <div className="info-card">
                                <FiBriefcase className="info-icon" />
                                <h3>Office Hours</h3>
                                <p>Mon - Fri: 9AM-6PM MST</p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Success Modal */}
                <AnimatePresence>
                    {showSuccess && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="modal-overlay"
                            onClick={() => setShowSuccess(false)}
                        >
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.8, opacity: 0 }}
                                className="modal-content"
                                onClick={e => e.stopPropagation()}
                            >
                                <div className="success-icon-large">
                                    <FiCheckCircle />
                                </div>
                                <h2>Message Sent!</h2>
                                <p>Thank you for contacting Techmorph Solution.</p>
                                <p className="modal-subtext">We've received your message and will get back to you within 24 hours.</p>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => setShowSuccess(false)}
                                >
                                    Close
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <Footer />
        </>
    );
};

export default Contact;
