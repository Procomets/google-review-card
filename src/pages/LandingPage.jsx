import React, { useState, useEffect } from 'react';
import ScrollProgressBar from '../components/landing/ScrollProgressBar';
import AmbientBackground from '../components/landing/AmbientBackground';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import TargetAudienceSection from '../components/landing/TargetAudienceSection';
import PricingSection from '../components/landing/PricingSection';
import FaqSection from '../components/landing/FaqSection';
import ContactSection from '../components/landing/ContactSection';
import Footer from '../components/landing/Footer';
import '../assets/landing.css';

export default function LandingPage() {
  const [selectedPackage, setSelectedPackage] = useState('3');

  useEffect(() => {
    // Scroll reveal observer
    const revealTargets = document.querySelectorAll(
      '.step-card, .audience-accordion-stage, .audience-companies-stats-section, .single-product-pricing-card, .faq-item, .contact-card-box, .contact-form-card, .section-header, .simulator-container'
    );

    revealTargets.forEach((el, idx) => {
      el.classList.add('scroll-reveal');
      const delay = (idx % 4) + 1;
      el.classList.add(`delay-${delay}`);
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
      );

      revealTargets.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }
  }, []);

  return (
    <div className="reviewcard-page">
      {/* <ScrollProgressBar /> */}
      <AmbientBackground />
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        {/* <TargetAudienceSection /> */}
        <PricingSection onSelectPackage={(pkg) => setSelectedPackage(pkg)} />
        <FaqSection />
        <ContactSection selectedPackage={selectedPackage} />
      </main>
      <Footer />
    </div>
  );
}
