import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { SHOWCASE_ITEMS } from '../data/siteData';
import { STUDIO_IMAGES } from '../data/images';
import { Reveal } from './Reveal';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
        );
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? SHOWCASE_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="section section-dark bg-grid-dark gallery-section">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow eyebrow-dark">Gallery &amp; Capabilities Showcase</span>
              <h2 className="section-title">A look at our printing and branding work</h2>
              <p className="section-lead">
                Representative visual preview across our core print, signage, glass film,
                stationery, and industrial safety categories.
              </p>
            </div>
            <span className="gallery-beta-note">
              <Info size={14} /> Illustrative preview images for beta demo
            </span>
          </div>
        </Reveal>

        <div className="gallery-bento">
          {SHOWCASE_ITEMS.map((item, idx) => {
            const img = STUDIO_IMAGES[item.imageKey] || STUDIO_IMAGES.hero;
            return (
              <motion.button
                key={item.id}
                type="button"
                className={`gallery-tile gallery-tile-${idx}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.06, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedIndex(idx)}
              >
                <img src={img} alt={item.title} loading="lazy" />
                <div className="gallery-tile-overlay">
                  <span className="gallery-tile-cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <span className="gallery-tile-expand" aria-hidden="true">
                    <Expand size={15} />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="lightbox-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={activeItem.title}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                aria-label="Close preview"
                onClick={() => setSelectedIndex(null)}
              >
                <X size={20} />
              </button>

              <div className="lightbox-media">
                <img
                  src={STUDIO_IMAGES[activeItem.imageKey] || STUDIO_IMAGES.hero}
                  alt={activeItem.title}
                />
                <button
                  type="button"
                  className="lightbox-nav lightbox-prev"
                  aria-label="Previous image"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
                    )
                  }
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  aria-label="Next image"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length)
                  }
                >
                  <ChevronRight size={22} />
                </button>
              </div>

              <div className="lightbox-caption">
                <div>
                  <span className="eyebrow eyebrow-dark">{activeItem.category}</span>
                  <h3>{activeItem.title}</h3>
                  <p>{activeItem.caption}</p>
                </div>
                <span className="lightbox-counter">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(SHOWCASE_ITEMS.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
