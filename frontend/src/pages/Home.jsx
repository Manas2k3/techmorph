import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSlider from '../components/HeroSlider';
import MoreThanRecruitment from '../components/MoreThanRecruitment';
import PartnerLogos from '../components/PartnerLogos';
import ServicesSection from '../components/ServicesSection';
import StatsCounter from '../components/StatsCounter';
import TestimonialsSection from '../components/TestimonialsSection';

export default function Home() {
    return (
        <>
            <Navbar />
            <div className="home-page">
                <HeroSlider />
                <MoreThanRecruitment />
                <PartnerLogos />
                <ServicesSection />
                <StatsCounter />
                <TestimonialsSection />
            </div>
            <Footer />
        </>
    );
}
