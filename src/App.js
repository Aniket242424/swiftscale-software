import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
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
import IntroLogoReveal, { INTRO_STORAGE_KEY } from './components/IntroLogoReveal';
import { ScrollProgressBar } from './components/MotionPrimitives';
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
    <main className="space-y-3">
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

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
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
          <Route path="/affiliate" element={<CareerAffiliate />} />
          <Route path="/join-us" element={<CareerAffiliate />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
      if (search.get('intro') === 'true' || search.get('replay') === 'true') {
        return true;
      }
      try {
        // Play once per opened browser tab/session; skip on page refresh
        return !sessionStorage.getItem(INTRO_STORAGE_KEY);
      } catch (e) {
        return false;
      }
    }
    return false;
  });

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      {showIntro && (
        <IntroLogoReveal onComplete={() => setShowIntro(false)} />
      )}
      <Router>
        <ScrollToTop />
        <AnimatedRoutes />
      </Router>
    </MotionConfig>
  );
}

export default App;
