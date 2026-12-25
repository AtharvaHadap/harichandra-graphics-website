import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight, X, MessageCircle, Layers } from 'lucide-react';
import { SERVICES, SERVICE_CATEGORIES, BUSINESS } from '../data/siteData';
import { STUDIO_IMAGES } from '../data/images';
import { Reveal } from './Reveal';

const CATEGORY_COLORS = {
  'Printing & Branding': '#0b84d8',
  'Signage & Fabrication': '#e12476',
  'Industrial & Safety': '#d49600',
  'Stationery & Identity': '#0b84d8',
  'Apparel & Merchandise': '#e12476',
};

export function ServicesSection({
  activeCategory,
  onCategoryChange,
  onSelectService,
}) {
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesCat =
        activeCategory === 'All' || service.category === activeCategory;
      const matchesQuery =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, search]);

  const isFiltering = activeCategory !== 'All' || search.trim().length > 0;
  const visibleServices = showAll || isFiltering ? filtered : filtered.slice(0, 12);

  return (
    <section id="services" className="section section-paper services-section">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">What we do</span>
              <h2 className="section-title">Everything we print and make</h2>
              <p className="section-lead">
                Pick a product to see details, or ask us for something custom. All 35 services from
                Harichandra Graphics, organized by craft.
              </p>
            </div>
            <div className="services-search-wrap">
              <Search size={17} className="services-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search ID cards, vinyl, brass letters..."
                aria-label="Search services"
                className="services-search-input"
              />
              {search && (
                <button
                  type="button"
                  className="services-search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <div className="filter-bar" role="tablist" aria-label="Filter services by category">
          {SERVICE_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? SERVICES.length
                : SERVICES.filter((s) => s.category === category).length;
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-pill ${active ? 'is-active' : ''}`}
                onClick={() => {
                  onCategoryChange(category);
                  if (category !== 'All') setShowAll(true);
                }}
              >
                <span>{category}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        {visibleServices.length === 0 ? (
          <div className="services-empty">
            <p>
              No matching service found for <strong>&ldquo;{search}&rdquo;</strong>.
            </p>
            <div className="services-empty-actions">
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => {
                  setSearch('');
                  onCategoryChange('All');
                }}
              >
                Reset filters
              </button>
              <a
                href={`https://wa.me/${BUSINESS.primaryWhatsapp}?text=${encodeURIComponent(
                  `Hi, I am looking for: ${search}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-wa btn-sm"
              >
                <MessageCircle size={15} /> Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <motion.div layout className="services-grid">
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service, idx) => {
                const img = STUDIO_IMAGES[service.imageKey] || STUDIO_IMAGES.hero;
                const accent = CATEGORY_COLORS[service.category] || '#0b84d8';
                return (
                  <motion.article
                    key={service.slug}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.03, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="service-card"
                    style={{ '--card-accent': accent }}
                  >
                    <button
                      type="button"
                      className="service-card-hit"
                      onClick={() => onSelectService(service)}
                    >
                      <div className="service-card-media">
                        <img src={img} alt={service.title} loading="lazy" />
                        <span className="service-card-cat">{service.category}</span>
                        {service.startingRate && (
                          <span className="service-card-rate">{service.startingRate}</span>
                        )}
                      </div>
                      <div className="service-card-body">
                        <div className="service-card-index">
                          <span>{String(SERVICES.indexOf(service) + 1).padStart(2, '0')}</span>
                          <span className="service-card-line" aria-hidden="true" />
                        </div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <div className="service-card-foot">
                          <span className="service-card-link">View details</span>
                          <span className="service-card-arrow">
                            <ArrowUpRight size={16} />
                          </span>
                        </div>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Expand / Collapse All 35 */}
        {!isFiltering && filtered.length > 12 && (
          <div className="services-more-row">
            <button
              type="button"
              className="btn btn-cyan"
              onClick={() => setShowAll((v) => !v)}
            >
              <Layers size={16} />
              <span>
                {showAll ? 'Show featured 12 services' : `View all ${SERVICES.length} services`}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
