import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Blog.css';

const Blog = () => {
    const blogPosts = [
        {
            title: 'The Future of RPO: Emerging Technologies & Workforce Dynamics',
            category: 'RPO Services',
            excerpt: 'Discover how emerging technologies are transforming recruitment process outsourcing and workforce management.',
            slug: 'future-of-rpo-emerging-technologies-workforce-dynamics'
        },
        {
            title: 'Stand Out in the U.S. IT Market: Essential Tips for Contract Professionals',
            category: 'Career Support',
            excerpt: 'Essential strategies for IT professionals to succeed in the competitive U.S. contract market.',
            slug: 'stand-out-us-it-market-essential-tips-contract-professionals'
        },
        {
            title: 'The Power of Global Talent Sourcing: Local Expertise Meets Global Reach',
            category: 'Talent Acquisition',
            excerpt: 'How combining local market knowledge with global reach creates superior recruitment outcomes.',
            slug: 'power-global-talent-sourcing-local-expertise-global-reach'
        },
        {
            title: 'RPO Best Practices: Optimizing Your Talent Acquisition Pipeline',
            category: 'RPO Services',
            excerpt: 'Best practices and strategies for optimizing your recruitment process outsourcing pipeline.',
            slug: 'rpo-best-practices-optimizing-talent-acquisition-pipeline'
        },
        {
            title: 'Mastering Contract Negotiation: Strategies for IT Professionals',
            category: 'Career Support',
            excerpt: 'Expert strategies for IT professionals to negotiate better contracts and advance their careers.',
            slug: 'mastering-contract-negotiation-strategies-it-professionals'
        },
        {
            title: 'AI in Recruitment: Transforming Talent Acquisition',
            category: 'Innovation',
            excerpt: 'How artificial intelligence is revolutionizing recruitment and talent acquisition processes.',
            slug: 'ai-recruitment-transforming-talent-acquisition'
        }
    ];

    return (
        <>
            <Navbar />
            <div className="blog-page">
                <section className="blog-hero">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="blog-hero-content"
                        >
                            <h1>Techmorph Solution Insights</h1>
                            <p className="hero-subtitle">Your Go-To Resource for Recruitment & Career Excellence</p>
                            <p className="hero-description">
                                Welcome to the Techmorph Solution blog - your comprehensive resource for insights, strategies,
                                and thought leadership in recruitment and career development.
                            </p>
                            <p className="hero-description">
                                Whether you're a hiring manager looking to optimize your talent acquisition strategy
                                through RPO services or an IT professional navigating the U.S. contract market with
                                our career support, we've got you covered.
                            </p>
                            <p className="hero-tagline">
                                Stay ahead. Stay informed. Stay inspired in recruitment and career growth.
                            </p>
                        </motion.div>
                    </div>
                </section>

                <section className="blog-featured">
                    <div className="container">
                        <h2 className="section-title">Must-Read Insights</h2>
                        <p className="section-subtitle">
                            Discover our most impactful articles on RPO services, career support, and talent acquisition innovation.
                        </p>
                    </div>
                </section>

                <section className="blog-content">
                    <div className="container">
                        <h2 className="section-title">All Articles</h2>
                        <div className="blog-grid">
                            {blogPosts.map((post, index) => (
                                <motion.article
                                    key={post.slug}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="blog-card"
                                >
                                    <div className="blog-category">{post.category}</div>
                                    <h3>{post.title}</h3>
                                    <p>{post.excerpt}</p>
                                    <Link to={`/blog/${post.slug}`} className="read-more">
                                        Read Article →
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="blog-cta">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="cta-content"
                        >
                            <h2>Join 50,000+ Professionals</h2>
                            <p>Stay updated with the latest insights in recruitment and career development.</p>
                            <Link to="/contact" className="btn btn-primary btn-large">
                                Subscribe to Our Newsletter
                            </Link>
                        </motion.div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default Blog;
