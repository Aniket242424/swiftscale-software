import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar, { TopBar } from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Features from './components/Features';
import Guarantees from './components/Guarantees';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import StudentProjects from './components/StudentProjects';
import CareerAffiliate from './components/CareerAffiliate';
import IntroLogoReveal from './components/IntroLogoReveal';
import { PrivacyPolicy, TermsOfService, CookiePolicy, NotFound } from './components/Legal';
import ProductsPage from './pages/Products';
import ServicesPage from './pages/Services';
import AboutPage from './pages/About';
import CareersPage from './pages/Careers';
import ContactPage from './pages/Contact';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const MainWebsite = () => (
  <div className="min-h-screen bg-[#E8E3FD] text-slate-950 overflow-x-hidden">
    <TopBar />
    <Navbar />
    <main className="space-y-4">
      <Hero />
      <Services />
      <Portfolio />
      <Pricing />
      <Features />
      <Guarantees />
      <About />
      <Contact />
    </main>
    <Footer />
    <WhatsAppWidget />
  </div>
);

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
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
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/portfolio" element={<ProductsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/student-projects" element={<StudentProjects />} />
          <Route path="/academic-solutions" element={<StudentProjects />} />
          <Route path="/final-year-projects" element={<StudentProjects />} />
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
