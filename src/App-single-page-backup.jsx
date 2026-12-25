import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { IntroAnimation } from './components/IntroAnimation';
import { Hero } from './components/Hero';
import { StatsStrip } from './components/StatsStrip';
import { CapabilitiesDial } from './components/CapabilitiesDial';
import { ServicesSection } from './components/ServicesSection';
import { IdCardSpotlight } from './components/IdCardSpotlight';
import { RatesSection } from './components/RatesSection';
import { AboutSection } from './components/AboutSection';
import { WhyAndWorkflow } from './components/WhyAndWorkflow';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { FloatingContact } from './components/FloatingContact';
import { STUDIO_IMAGES } from './data/images';
import './App.css';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleBrowseCategory = (category) => {
    setActiveCategory(category);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <IntroAnimation />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <Navbar onSelectService={setSelectedService} />

      <main id="main-content">
        <Hero heroImage={STUDIO_IMAGES.hero} />
        <StatsStrip />
        <CapabilitiesDial onBrowseCategory={handleBrowseCategory} />
        <ServicesSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectService={setSelectedService}
        />
        <IdCardSpotlight onSelectService={setSelectedService} />
        <RatesSection />
        <AboutSection />
        <WhyAndWorkflow />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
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
