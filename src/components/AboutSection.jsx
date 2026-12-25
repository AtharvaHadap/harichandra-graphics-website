import { ArrowRight, MapPin, Clock, Star } from 'lucide-react';
import { ABOUT, BUSINESS } from '../data/siteData';
import { STUDIO_IMAGES } from '../data/images';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="about-wrapper">
      <div className="section section-stone about-main">
        <div className="container">
          <div className="about-grid">
            <Reveal className="about-copy">
              <span className="eyebrow">About Harichandra Graphics</span>
              <h2 className="section-title">{ABOUT.heading}</h2>

              <div className="about-paragraphs">
                {ABOUT.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              <div className="about-highlights">
                {ABOUT.highlights.map((item, idx) => {
                  const Icons = [MapPin, Star, Clock];
                  const Icon = Icons[idx] || MapPin;
                  return (
                    <div key={item.title} className="about-highlight-tile">
                      <Icon size={18} className="about-tile-icon" />
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="about-actions">
                <a href="#contact" className="btn btn-primary">
                  <span>Talk to us</span>
                  <ArrowRight size={16} />
                </a>
                <a href="#services" className="btn btn-outline-light">
                  <span>Our services</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="about-visual">
              <div className="about-photo-stack">
                <div className="about-photo-primary">
                  <img
                    src={STUDIO_IMAGES.signage}
                    alt="Architectural ACP cladding, stainless steel, brass, and LED signage craft"
                  />
                  <span className="about-photo-cap">Signage &amp; Metalwork Fabrication</span>
                </div>
                <div className="about-photo-secondary">
                  <img
                    src={STUDIO_IMAGES.glassFilm}
                    alt="Office frosted glass film, vinyl wall branding, and roll-up standees"
                  />
                  <span className="about-photo-cap">Glass Film &amp; Corporate Branding</span>
                </div>
                <div className="about-est-stamp" aria-hidden="true">
                  <span className="est-lbl">EST.</span>
                  <span className="est-yr">{BUSINESS.foundingYear}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Zero-Gap 50/50 High-Contrast Statement Band (inspired by industrial split cadence) */}
      <div className="split-banner">
        <div className="split-panel split-panel-cyan">
          <span className="split-kicker">One Place Promise</span>
          <h3>{BUSINESS.tagline}</h3>
        </div>
        <div className="split-panel split-panel-ink">
          <span className="split-kicker split-kicker-amber">Location &amp; Coverage</span>
          <h3>{BUSINESS.subline}</h3>
          <p>{BUSINESS.address.full}</p>
        </div>
      </div>
    </section>
  );
}
