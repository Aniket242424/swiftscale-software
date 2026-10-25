import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Hero from './components/Hero';
import Services from './components/Services';
import Features from './components/Features';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Guarantees from './components/Guarantees';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import StudentProjects from './components/StudentProjects';
import CareerAffiliate from './components/CareerAffiliate';
import Navbar from './components/Navbar';
import IntroLogoReveal from './components/IntroLogoReveal';
import { PrivacyPolicy, TermsOfService, CookiePolicy, NotFound } from './components/Legal';
import ServicesPage from './pages/Services';
import CareersPage from './pages/Careers';

// Scroll to top on route change (skip if URL has a hash anchor)
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

// About page — standalone route
const AboutPage = () => (
  <div className="App">
    <div className="relative bg-navy">
      <Navbar />
    </div>
    <About />
    <Footer />
    <WhatsAppWidget />
  </div>
);

// Main website component
const MainWebsite = () => (
  <div className="App">
    <Hero />
    <Services />
    <Features />
    <Portfolio />
    <Pricing />
    <Guarantees />
    <About />
    <Contact />
    <Footer />
    <WhatsAppWidget />
  </div>
);

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
      // Support manual replaying via ?intro=true or ?replay=true
      if (search.get('intro') === 'true' || search.get('replay') === 'true') {
        return true;
      }
      try {
        const alreadyPlayed = localStorage.getItem('swiftscale_intro_v2');
        return !alreadyPlayed;
      } catch (e) {
        return false;
      }
    }
    return false;
  });

  return (
    <>
      {showIntro && (
        <IntroLogoReveal onComplete={() => setShowIntro(false)} />
      )}
      <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainWebsite />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/student-projects" element={<StudentProjects />} />
        <Route path="/academic-solutions" element={<StudentProjects />} />
        <Route path="/final-year-projects" element={<StudentProjects />} />
        <Route path="/careers" element={<CareersPage />} />
        {/* Sales-associate affiliate programme — a separate audience from engineering roles */}
        <Route path="/affiliate" element={<CareerAffiliate />} />
        <Route path="/join-us" element={<CareerAffiliate />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
