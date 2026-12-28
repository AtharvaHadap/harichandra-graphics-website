
import { useEffect, useState } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';

import { Navbar } from './components/Navbar';
import { IntroAnimation } from './components/IntroAnimation';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { FloatingContact } from './components/FloatingContact';

import { HomePage } from './pages/Home';
import { ServicesPage } from './pages/Services';
import { PortfolioPage } from './pages/Portfolio';
import { AboutPage } from './pages/About';
import { ContactPage } from './pages/Contact';

import './App.css';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);
  useEffect(() => {
  const protectImages = (event) => {
    if (event.target instanceof Element &&
        event.target.closest('img')) {
      event.preventDefault();
    }
  };

  document.addEventListener('contextmenu', protectImages);
  document.addEventListener('dragstart', protectImages);

  return () => {
    document.removeEventListener('contextmenu', protectImages);
    document.removeEventListener('dragstart', protectImages);
  };
}, []);

  const handleBrowseCategory = (category) => {
    setActiveCategory(category);
    navigate('/services');
  };

  return (
    <MotionConfig reducedMotion="user">
      <IntroAnimation />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <Navbar onSelectService={setSelectedService} />

      <main id="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage onBrowseCategory={handleBrowseCategory} />
            }
          />

          <Route
            path="/services"
            element={
              <ServicesPage
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                onSelectService={setSelectedService}
              />
            }
          />

          <Route
            path="/portfolio"
            element={<PortfolioPage />}
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />

          <Route path="*" element={<HomePage onBrowseCategory={handleBrowseCategory} />} />
        </Routes>
      </main>

      <Footer onSelectService={setSelectedService} />

      <FloatingContact />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectService={setSelectedService}
      />
    </MotionConfig>
  );
}
