import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Phone, MapPin, ArrowRight } from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/siteData';
import { STUDIO_IMAGES } from '../data/images';

export function ServiceModal({ service, onClose, onSelectService }) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  const related = service
    ? SERVICES.filter(
        (s) => s.slug !== service.slug && s.category === service.category
      ).slice(0, 6)
    : [];

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-label={service.title}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Close service details"
              onClick={onClose}
            >
              <X size={20} />
            </button>

            <div className="service-modal-grid">
              <div className="service-modal-media">
                <img
                  src={STUDIO_IMAGES[service.imageKey] || STUDIO_IMAGES.hero}
                  alt={service.title}
                />
                <span className="service-modal-badge">{service.category}</span>
                {service.startingRate && (
                  <span className="service-modal-rate">
                    Indicative: {service.startingRate}
                  </span>
                )}
              </div>

              <div className="service-modal-body">
                <span className="eyebrow">{service.originalGroup}</span>
                <h2>{service.title}</h2>
                <p className="service-modal-lead">{service.description}</p>
                <p className="service-modal-note">
                  Share your size, quantity and design (or tell us the idea and we will design it).
                  We will confirm the price and timeline.
                </p>

                <div className="service-modal-actions">
                  <a
                    href={`https://wa.me/${BUSINESS.primaryWhatsapp}?text=${encodeURIComponent(
                      `Hi, I need ${service.title}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-wa"
                  >
                    <MessageCircle size={16} />
                    <span>Ask on WhatsApp</span>
                  </a>
                  <a
                    href={`tel:+${BUSINESS.contacts[0].phones[0].raw}`}
                    className="btn btn-primary"
                  >
                    <Phone size={15} />
                    <span>Call now</span>
                  </a>
                  <a href="#contact" className="btn btn-outline-light" onClick={onClose}>
                    <MapPin size={15} />
                    <span>Visit us</span>
                  </a>
                </div>

                {related.length > 0 && (
                  <div className="service-modal-related">
                    <h4>More in {service.category}</h4>
                    <div className="related-chips">
                      {related.map((item) => (
                        <button
                          key={item.slug}
                          type="button"
                          onClick={() => onSelectService(item)}
                        >
                          <span>{item.title}</span>
                          <ArrowRight size={12} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
