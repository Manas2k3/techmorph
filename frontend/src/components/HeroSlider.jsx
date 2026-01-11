import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './HeroSlider.css';

const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            heading: 'Stronger Teams Start With Smarter Hiring',
            subheading: 'TechMorph Solution is a global IT staffing partner focused on placing the right candidates at the right time to help organizations scale with confidence.',
            keyPoints: [
                'Multi-market recruitment expertise',
                '24/7 sourcing and screening support'
            ],
            cta1: { text: 'Partner With Us', link: '/contact' },
            cta2: { text: 'Discover RPO Solutions', link: '/services/rpo' },
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
            audience: 'organizations'
        },
        {
            id: 2,
            heading: 'Your Next IT Opportunity Starts Here',
            subheading: 'From interview prep to contract placements, we guide IT professionals (Java, .NET, Cloud, DevOps, QA & more) toward high-value career opportunities across the USA.',
            keyPoints: [
                'Personalized career guidance',
                'Contract & project-based roles'
            ],
            cta1: { text: 'Find Your Next Role', link: '/services/career-support' },
            cta2: { text: 'Advance Your Career', link: '/services/career-support' },
            image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop',
            audience: 'professionals'
        },
        {
            id: 3,
            heading: 'Where Talent Strategy Meets Real Results',
            subheading: 'Our recruitment solutions blend industry insight, advanced sourcing methods, and transparent reporting to deliver measurable hiring impact across United States, Canada, United Kingdom, Singapore, India, Germany, Australia and New Zealand.',
            keyPoints: [
                'End-to-end talent acquisition',
                'Reduced hiring time & cost'
            ],
            cta1: { text: 'Explore How We Work', link: '/about' },
            cta2: { text: 'Advance Your Career', link: '/services/career-support' },
            image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop',
            audience: 'excellence'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 7000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <section className="hero-slider">
            <div className="container">
                <div className="hero-slider-wrapper">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                            className="hero-slide"
                        >
                            <div className="hero-content">
                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="hero-heading"
                                >
                                    {slides[currentSlide].heading}
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="hero-subheading"
                                >
                                    {slides[currentSlide].subheading}
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="hero-key-points"
                                >
                                    {slides[currentSlide].keyPoints.map((point, index) => (
                                        <div key={index} className="key-point">
                                            <span className="key-point-dot"></span>
                                            {point}
                                        </div>
                                    ))}
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="hero-ctas"
                                >
                                    <Link to={slides[currentSlide].cta1.link} className="btn btn-primary">
                                        {slides[currentSlide].cta1.text}
                                        <FiArrowRight style={{ marginLeft: '0.5rem' }} />
                                    </Link>
                                    <Link to={slides[currentSlide].cta2.link} className="btn btn-secondary">
                                        {slides[currentSlide].cta2.text}
                                    </Link>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="hero-image"
                            >
                                <img src={slides[currentSlide].image} alt={slides[currentSlide].heading} />
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Controls */}
                    <button onClick={prevSlide} className="hero-nav-btn hero-nav-prev">
                        <FiChevronLeft />
                    </button>
                    <button onClick={nextSlide} className="hero-nav-btn hero-nav-next">
                        <FiChevronRight />
                    </button>

                    {/* Slide Indicators */}
                    <div className="hero-indicators">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`hero-indicator ${currentSlide === index ? 'active' : ''}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSlider;
