import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Printer, Sparkles, ShieldAlert, CreditCard, Shirt } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { STUDIO_IMAGES } from '../data/images';
import { Reveal } from './Reveal';

const DISCIPLINES = [
  {
    id: '01',
    category: 'Printing & Branding',
    shortLabel: 'Print & Vinyl',
    title: 'Printing & Branding',
    summary:
      'Vinyl, flex, UV, one-way vision, frosted glass film, canvas, retro prints, standees, wall branding, labels, and creative ads.',
    image: STUDIO_IMAGES.canvasVinyl,
    accent: '#34a8f5',
    icon: Printer,
  },
  {
    id: '02',
    category: 'Signage & Fabrication',
    shortLabel: 'Sign Boards',
    title: 'Signage & Fabrication',
    summary:
      'Night-glow, acrylic LED, and ACP sign boards, SS name plates, bungalow MS/SS letters, brass letters, and precision laser engraving.',
    image: STUDIO_IMAGES.signage,
    accent: '#e12476',
    icon: Sparkles,
  },
  {
    id: '03',
    category: 'Industrial & Safety',
    shortLabel: 'Safety & 5S',
    title: 'Industrial & Safety',
    summary:
      'Purpose-built industrial sign boards, highway signs, and Safety 5S & ISO posters crafted for factories and the MIDC belt.',
    image: STUDIO_IMAGES.industrial,
    accent: '#f5b921',
    icon: ShieldAlert,
  },
  {
    id: '04',
    category: 'Stationery & Identity',
    shortLabel: 'ID & Cards',
    title: 'Stationery & Identity',
    summary:
      'PVC ID cards, lanyards, magnetic badges, visiting cards, brochures, letterheads, bill books, certificates, logos, and stamps.',
    image: STUDIO_IMAGES.stationery,
    accent: '#34a8f5',
    icon: CreditCard,
  },
  {
    id: '05',
    category: 'Apparel & Merchandise',
    shortLabel: 'Merch & Gifts',
    title: 'Apparel & Merchandise',
    summary:
      'Custom fabric prints, T-shirt logo printing, corporate diaries, and photo or logo printed coffee mugs for events and teams.',
    image: STUDIO_IMAGES.glassFilm,
    accent: '#e12476',
    icon: Shirt,
  },
];

export function CapabilitiesDial({ onBrowseCategory }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = DISCIPLINES[activeIndex];
  const activeServices = SERVICES.filter((s) => s.category === active.category);
  const ActiveIcon = active.icon;

  return (
    <section className="section section-ink bg-grid-dark capabilities-section">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow eyebrow-amber">Print Disciplines</span>
              <h2 className="section-title">Explore what we produce</h2>
              <p className="section-lead">
                Hover or tap a discipline to preview the range of materials and services handled
                in-house at our Bhosari workshop.
              </p>
            </div>
            <span className="reg-mark" aria-hidden="true">
              01 — 05 · 35 SERVICES
            </span>
          </div>
        </Reveal>

        <div className="dial-layout">
          {/* Left: Precision Selector Ring / Discipline List */}
          <div className="dial-selector" role="tablist" aria-label="Service categories">
            <div className="dial-ring-wrap">
              <div className="dial-ring-outer" aria-hidden="true" />
              <div className="dial-ring-inner" aria-hidden="true">
                <span className="dial-center-num">{active.id}</span>
                <span className="dial-center-label">{activeServices.length} items</span>
              </div>
              {DISCIPLINES.map((disc, idx) => {
                const angleDeg = -90 + idx * (360 / DISCIPLINES.length);
                const rad = (angleDeg * Math.PI) / 180;
                const radiusPct = 42;
                const left = 50 + Math.cos(rad) * radiusPct;
                const top = 50 + Math.sin(rad) * radiusPct;
                const isSelected = idx === activeIndex;
                const Icon = disc.icon;
                return (
                  <button
                    key={disc.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`dial-node ${isSelected ? 'is-active' : ''}`}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      '--node-accent': disc.accent,
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <Icon size={17} />
                    <span className="dial-node-id">{disc.id}</span>
                  </button>
                );
              })}
            </div>

            <div className="dial-list">
              {DISCIPLINES.map((disc, idx) => {
                const isSelected = idx === activeIndex;
                const count = SERVICES.filter((s) => s.category === disc.category).length;
                return (
                  <button
                    key={disc.id}
                    type="button"
                    className={`dial-list-btn ${isSelected ? 'is-active' : ''}`}
                    style={{ '--item-accent': disc.accent }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="dial-list-num">{disc.id}</span>
                    <span className="dial-list-title">{disc.title}</span>
                    <span className="dial-list-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Preview Stage */}
          <div className="dial-preview-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="dial-preview-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="dial-preview-media">
                  <img src={active.image} alt={active.title} />
                  <span
                    className="dial-preview-accent-bar"
                    style={{ background: active.accent }}
                    aria-hidden="true"
                  />
                  <span className="dial-preview-tag">
                    <ActiveIcon size={14} />
                    {activeServices.length} Services
                  </span>
                </div>

                <div className="dial-preview-body">
                  <div className="dial-preview-head">
                    <span className="dial-preview-num" style={{ color: active.accent }}>
                      {active.id}
                    </span>
                    <h3>{active.title}</h3>
                  </div>

                  <p className="dial-preview-desc">{active.summary}</p>

                  <div className="dial-preview-chips">
                    {activeServices.slice(0, 6).map((service) => (
                      <span key={service.slug} className="dial-chip">
                        {service.title}
                      </span>
                    ))}
                    {activeServices.length > 6 && (
                      <span className="dial-chip dial-chip-more">
                        +{activeServices.length - 6} more
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="dial-preview-cta"
                    style={{ '--cta-accent': active.accent }}
                    onClick={() => onBrowseCategory?.(active.category)}
                  >
                    <span>Filter {active.title} services</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
