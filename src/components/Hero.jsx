import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Star,
  Calendar,
  Clock,
  MapPin,
  Layers,
} from 'lucide-react';
import { BUSINESS, HERO_ROTATING_SERVICES } from '../data/siteData';

export function Hero({ heroImage }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_SERVICES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="hero-section" ref={heroRef}>
      {/* Parallax Studio Background */}
      <motion.div className="hero-media" style={{ y: bgY, scale: bgScale }} aria-hidden="true">
        <img src={heroImage} alt="" className="hero-bg-img" />
        <div className="hero-scrim" />
        <div className="hero-grid-overlay bg-grid-dark" />
      </motion.div>

      {/* Subtle Ambient CMYK Light Orbs */}
      <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
      <div className="hero-orb hero-orb-magenta" aria-hidden="true" />

      <div className="container hero-container">
        <motion.div className="hero-content" style={{ y: contentY }}>
          <motion.div
            className="hero-kicker-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-eyebrow">{BUSINESS.eyebrow}</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Every business,
            <span className="hero-title-accent"> one print shop.</span>
          </motion.h1>

          <motion.div
            className="hero-rotator"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-rotator-prefix">We do</span>
            <div className="hero-rotator-window" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_ROTATING_SERVICES[phraseIndex]}
                  className="hero-rotator-word"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  {HERO_ROTATING_SERVICES[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {BUSINESS.heroLead}
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to="/contact" className="btn btn-primary">
               <span>Get a quote</span>
               <ArrowRight size={17} />
            </Link>
            <a
              href={`https://wa.me/${BUSINESS.primaryWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-wa"
            >
              <MessageCircle size={17} />
              <span>WhatsApp us</span>
            </a>
            <Link to="/services" className="btn btn-outline-dark">
                <Layers size={16} />
                <span>See 35 services</span>
            </Link> 
          </motion.div>

          <motion.div
            className="hero-badges"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <a
              href={BUSINESS.justdial.url}
              target="_blank"
              rel="noreferrer"
              className="hero-badge"
            >
              <Star size={14} className="badge-icon-amber" />
              <span>5.0 on Justdial</span>
            </a>
            <span className="hero-badge">
              <Calendar size={14} className="badge-icon-cyan" />
              <span>Since {BUSINESS.foundingYear}</span>
            </span>
            <span className="hero-badge">
              <Clock size={14} className="badge-icon-magenta" />
              <span>Open daily 9–8</span>
            </span>
            <span className="hero-badge">
              <MapPin size={14} className="badge-icon-cyan" />
              <span>Bhosari, Pune</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Right Floating Proof Card — inspired by high-credibility industrial showcase */}
        <motion.aside
          className="hero-spec-card"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.78, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-spec-head">
            <span className="reg-dots" aria-hidden="true">
              <i style={{ background: '#34a8f5' }} />
              <i style={{ background: '#e12476' }} />
              <i style={{ background: '#f5b921' }} />
              <i style={{ background: '#e6eaf2' }} />
            </span>
            <span className="hero-spec-code">EST. 2017 · PUNE</span>
          </div>

          <p className="hero-spec-tagline">{BUSINESS.tagline}</p>

          <div className="hero-spec-grid">
            <div className="hero-spec-item">
              <span className="hero-spec-num">35+</span>
              <span className="hero-spec-lbl">Print &amp; Sign Services</span>
            </div>
            <div className="hero-spec-item">
              <span className="hero-spec-num">7 Days</span>
              <span className="hero-spec-lbl">9:00 AM – 8:00 PM</span>
            </div>
          </div>

          <div className="hero-spec-divider" />

          <div className="hero-spec-address">
            <span className="hero-spec-label">Workshop &amp; Shop</span>
            <p>
              {BUSINESS.address.line1}
              <br />
              {BUSINESS.address.line2}
            </p>
          </div>

          <a href="#rates" className="hero-spec-link">
            <span>View indicative starting rates</span>
            <ArrowRight size={15} />
          </a>
        </motion.aside>
      </div>

      {/* Bottom Scroll Marquee Strip */}
      <div className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker-track">
          {[...HERO_ROTATING_SERVICES, ...HERO_ROTATING_SERVICES].map((item, i) => (
            <span key={`${item}-${i}`} className="hero-ticker-item">
              <i />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
