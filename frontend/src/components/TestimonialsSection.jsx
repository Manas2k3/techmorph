import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'CTO, TechCorp Inc.',
            content:
                'Techmorph Solution transformed our hiring process. Their strategic approach helped us build a world-class engineering team in record time.',
            rating: 5,
        },
        {
            name: 'Michael Chen',
            role: 'Senior Developer',
            content:
                'The career support I received was exceptional. They helped me land my dream role at a Fortune 500 company.',
            rating: 5,
        },
        {
            name: 'Emily Rodriguez',
            role: 'HR Director, GlobalTech',
            content:
                'Outstanding RPO services! Their team understood our culture and consistently delivered high-quality candidates.',
            rating: 5,
        },
        {
            name: 'David Park',
            role: 'Full Stack Engineer',
            content:
                'From resume optimization to interview prep, Techmorph Solution was with me every step of the way. Highly recommended!',
            rating: 5,
        },
        {
            name: 'Lisa Anderson',
            role: 'VP of Engineering, StartupXYZ',
            content:
                'Their technology solutions streamlined our entire recruitment workflow. We\'ve seen a 40% improvement in time-to-hire.',
            rating: 5,
        },
        {
            name: 'James Wilson',
            role: 'DevOps Specialist',
            content:
                'The skill development programs helped me upskill and transition into a senior role. Grateful for their support!',
            rating: 5,
        },
    ];

    return (
        <section id="testimonials" className="testimonials-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="testimonials-header"
                >
                    <h2 className="testimonials-title">Success Stories</h2>
                    <p className="testimonials-description">
                        Hear from the organizations and professionals who have achieved their goals
                        with Techmorph Solution.
                    </p>
                </motion.div>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="testimonial-card"
                        >
                            <div className="testimonial-rating">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <FiStar key={i} className="star-icon" />
                                ))}
                            </div>

                            <p className="testimonial-content">"{testimonial.content}"</p>

                            <div className="testimonial-author">
                                <p className="author-name">{testimonial.name}</p>
                                <p className="author-role">{testimonial.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
