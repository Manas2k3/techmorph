import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiBriefcase, FiTrendingUp, FiGlobe } from 'react-icons/fi';
import './StatsCounter.css';

const Counter = ({ target, suffix, isVisible }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isVisible) return;

        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [isVisible, target]);

    return (
        <span className="stat-number">
            {String(count)}
            {suffix}
        </span>
    );
};

const StatsCounter = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    const stats = [
        {
            icon: <FiUsers className="stat-icon" />,
            number: 500,
            suffix: '+',
            label: 'Organizations Partnered',
        },
        {
            icon: <FiBriefcase className="stat-icon" />,
            number: 7000,
            suffix: '+',
            label: 'Professionals Placed',
        },
        {
            icon: <FiTrendingUp className="stat-icon" />,
            number: 15,
            suffix: '+',
            label: 'Industries Covered',
        },
        {
            icon: <FiGlobe className="stat-icon" />,
            number: 2,
            suffix: '',
            label: 'Global Offices',
        },
    ];

    useEffect(() => {
        const currentRef = sectionRef.current;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    return (
        <section ref={sectionRef} className="stats-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="stats-header"
                >
                    <h2 className="stats-title">Making a Difference Since 2020</h2>
                    <p className="stats-description">
                        Our commitment to excellence has helped thousands of organizations and
                        professionals achieve their goals.
                    </p>
                </motion.div>

                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="stats-card"
                        >
                            <div className="stat-icon-wrapper">{stat.icon}</div>
                            <Counter target={stat.number} suffix={stat.suffix} isVisible={isVisible} />
                            <p className="stat-label">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsCounter;
