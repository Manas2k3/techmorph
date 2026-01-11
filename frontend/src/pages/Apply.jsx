import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FiUpload, FiCheckCircle } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { submitJobApplication } from '../utils/api';
import './Apply.css';

export default function ApplyPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const position = searchParams.get('position') || 'Open Position';

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        linkedin: '',
        yearsExperience: '',
        coverLetter: '',
        resume: null
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [filePreview, setFilePreview] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0] || (e.dataTransfer && e.dataTransfer.files[0]);
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setErrors(prev => ({ ...prev, resume: 'File size must be less than 5MB' }));
                return;
            }
            setFormData(prev => ({ ...prev, resume: file }));
            setErrors(prev => ({ ...prev, resume: '' }));

            // Manage preview
            if (filePreview) URL.revokeObjectURL(filePreview);
            if (file.type === 'application/pdf') {
                setFilePreview(URL.createObjectURL(file));
            } else {
                setFilePreview(null);
            }
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
            newErrors.email = 'Invalid email address';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.yearsExperience) newErrors.yearsExperience = 'Please select your experience level';
        if (!formData.resume) newErrors.resume = 'Resume is required';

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
            const formDataToSend = new FormData();
            formDataToSend.append('fullName', formData.fullName);
            formDataToSend.append('email', formData.email);
            formDataToSend.append('phone', formData.phone);
            formDataToSend.append('linkedin', formData.linkedin);
            formDataToSend.append('yearsExperience', formData.yearsExperience);
            formDataToSend.append('coverLetter', formData.coverLetter);
            formDataToSend.append('position', position);
            if (formData.resume) {
                formDataToSend.append('resume', formData.resume);
            }

            await submitJobApplication(formDataToSend);
            setShowSuccess(true);
        } catch (err) {
            setErrors({ submit: err.message || 'Something went wrong. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Success Modal is handled within the main return via AnimatePresence

    return (
        <>
            <Navbar />
            <div className="apply-page">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="apply-header"
                    >
                        <h1>Apply for Position</h1>
                        <p className="position-title">{position}</p>
                        <p className="apply-subtitle">
                            Join our team and make an impact in the recruitment industry.
                            Fill out the form below to submit your application.
                        </p>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        onSubmit={handleSubmit}
                        className="apply-form"
                    >
                        <div className="form-section">
                            <h2>Personal Information</h2>

                            <div className="form-group">
                                <label htmlFor="fullName">Full Name *</label>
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

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="email">Email Address *</label>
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

                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number *</label>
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
                            </div>

                            <div className="form-group">
                                <label htmlFor="linkedin">LinkedIn Profile</label>
                                <input
                                    type="url"
                                    id="linkedin"
                                    name="linkedin"
                                    value={formData.linkedin}
                                    onChange={handleChange}
                                    placeholder="https://linkedin.com/in/yourprofile"
                                    disabled={isSubmitting}
                                />
                            </div>
                        </div>

                        <div className="form-section">
                            <h2>Professional Background</h2>

                            <div className="form-group">
                                <label htmlFor="yearsExperience">Years of Experience *</label>
                                <select
                                    id="yearsExperience"
                                    name="yearsExperience"
                                    value={formData.yearsExperience}
                                    onChange={handleChange}
                                    className={errors.yearsExperience ? 'is-invalid' : ''}
                                    disabled={isSubmitting}
                                >
                                    <option value="">Select experience level</option>
                                    <option value="0-2">0-2 years</option>
                                    <option value="3-5">3-5 years</option>
                                    <option value="6-10">6-10 years</option>
                                    <option value="10+">10+ years</option>
                                </select>
                                {errors.yearsExperience && <span className="error-text">{errors.yearsExperience}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="coverLetter">Cover Letter</label>
                                <textarea
                                    id="coverLetter"
                                    name="coverLetter"
                                    value={formData.coverLetter}
                                    onChange={handleChange}
                                    rows="6"
                                    placeholder="Tell us why you're interested in this position and what makes you a great fit..."
                                    disabled={isSubmitting}
                                ></textarea>
                            </div>

                            <div className="form-group full-width">
                                <label>Resume/CV * (PDF, DOC, DOCX - Max 5MB)</label>
                                <div
                                    className={`file-upload-zone ${formData.resume ? 'has-file' : ''} ${errors.resume ? 'has-error' : ''}`}
                                    onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('drag-over'); }}
                                    onDragLeave={(e) => { e.preventDefault(); e.currentTarget.classList.remove('drag-over'); }}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        e.currentTarget.classList.remove('drag-over');
                                        const file = e.dataTransfer.files[0];
                                        if (file) handleFileChange({ target: { files: [file] } });
                                    }}
                                >
                                    <input
                                        type="file"
                                        id="resume"
                                        name="resume"
                                        onChange={handleFileChange}
                                        accept=".pdf,.doc,.docx"
                                        disabled={isSubmitting}
                                    />
                                    <label htmlFor="resume" className="upload-content">
                                        <div className="upload-icon-circle">
                                            <FiUpload />
                                        </div>
                                        {formData.resume ? (
                                            <div className="file-info-container">
                                                <div className="file-preview-mini">
                                                    {filePreview ? (
                                                        <iframe
                                                            src={`${filePreview}#toolbar=0&navpanes=0&scrollbar=0`}
                                                            title="Resume Preview"
                                                            className="mini-preview-frame"
                                                        />
                                                    ) : (
                                                        <div className="doc-icon-placeholder text-center">
                                                            <FiUpload size={32} />
                                                            <p>Preview not available for .doc/.docx</p>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="file-details">
                                                    <span className="file-name">{formData.resume.name}</span>
                                                    <span className="file-size">{(formData.resume.size / 1024 / 1024).toFixed(2)} MB</span>
                                                    <button
                                                        type="button"
                                                        className="remove-file"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            setFormData(prev => ({ ...prev, resume: null }));
                                                            if (filePreview) URL.revokeObjectURL(filePreview);
                                                            setFilePreview(null);
                                                        }}
                                                    >
                                                        <span>✕</span> Remove and Change File
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="upload-text">
                                                <strong>Click to upload</strong> or drag and drop
                                                <span>Maximum file size: 5MB (PDF Recommended for preview)</span>
                                            </div>
                                        )}
                                    </label>
                                </div>
                                {errors.resume && <span className="error-text">{errors.resume}</span>}
                            </div>
                        </div>

                        {errors.submit && (
                            <div className="form-error-message">
                                {errors.submit}
                            </div>
                        )}

                        <div className="form-actions">
                            <button
                                type="button"
                                onClick={() => navigate('/career')}
                                className="btn btn-secondary-outline"
                                disabled={isSubmitting}
                            >
                                Back to Careers
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary btn-submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="loader-dots">Submitting</span>
                                    </>
                                ) : (
                                    'Submit Application'
                                )}
                            </button>
                        </div>
                    </motion.form>
                </div>
            </div>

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
                            <h2>Application Submitted!</h2>
                            <p>Thank you for applying for the <strong>{position}</strong> role.</p>
                            <p className="modal-subtext">
                                We've received your application. Our team will review it and get back to you within 5-7 business days.
                            </p>
                            <div className="success-actions">
                                <button
                                    onClick={() => navigate('/career')}
                                    className="btn btn-secondary-outline"
                                    style={{ width: '100%', marginBottom: '1rem' }}
                                >
                                    View Other Open Positions
                                </button>
                                <button
                                    onClick={() => navigate('/')}
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                >
                                    Return to Home
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </>
    );
}
