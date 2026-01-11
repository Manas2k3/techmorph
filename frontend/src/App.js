import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogArticle from './pages/BlogArticle';
import Career from './pages/Career';
import Apply from './pages/Apply';
import Contact from './pages/Contact';

// Service Pages
import RPOServices from './pages/RPOServices';
import StaffingSolutions from './pages/StaffingSolutions';
import ITJobPlacement from './pages/ITJobPlacement';
import Outplacement from './pages/Outplacement';
import CareerCoaching from './pages/CareerCoaching';
import CareerGuidance from './pages/CareerGuidance';
import CareerSupport from './pages/CareerSupport';
import RecruitmentInterview from './pages/RecruitmentInterview';
import ScrollToTop from './components/ScrollToTop';

function App() {
    return (
        <Router basename="/">
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogArticle />} />
                <Route path="/career" element={<Career />} />
                <Route path="/career/apply" element={<Apply />} />
                <Route path="/contact" element={<Contact />} />

                {/* Service Routes */}
                <Route path="/services/rpo" element={<RPOServices />} />
                <Route path="/services/staffing-solutions" element={<StaffingSolutions />} />
                <Route path="/services/it-job-placement" element={<ITJobPlacement />} />
                <Route path="/services/outplacement" element={<Outplacement />} />
                <Route path="/services/career-coaching" element={<CareerCoaching />} />
                <Route path="/services/career-guidance" element={<CareerGuidance />} />
                <Route path="/services/career-support" element={<CareerSupport />} />
                <Route path="/services/recruitment-interview" element={<RecruitmentInterview />} />

                {/* Catch-all route - redirects unknown paths to home */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
