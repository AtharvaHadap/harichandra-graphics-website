import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowUpRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { BrandWordmark } from './BrandLogo';
import { BUSINESS, SERVICES, SERVICE_CATEGORIES } from '../data/siteData';

function getShopOpenStatus() {
  try {
    const now = new Date();
    const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
    const ist = new Date(istString);
    const mins = ist.getHours() * 60 + ist.getMinutes();
    return mins >= 9 * 60 && mins < 20 * 60;
  } catch {
    return true;
  }
}

export function Navbar({ onSelectService }) {
    const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(getShopOpenStatus);
  const dropdownRef = useRef(null);
    useEffect(() => {
    const updateMegaPosition = () => {
      const wrapper = dropdownRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const screenWidth = document.documentElement.clientWidth;
      const menuWidth = Math.min(980, screenWidth - 32);
      const halfWidth = menuWidth / 2;
      const center = rect.left + rect.width / 2;

      const safeCenter = Math.max(
        16 + halfWidth,
        Math.min(center, screenWidth - 16 - halfWidth)
      );

      wrapper.style.setProperty(
        '--mega-left',
        `${safeCenter - rect.left}px`
      );
    };

    updateMegaPosition();

    window.addEventListener('resize', updateMegaPosition);

    return () => {
      window.removeEventListener('resize', updateMegaPosition);
    };
  }, [dropdownOpen, scrolled]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setIsOpenNow(getShopOpenStatus()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const categories = SERVICE_CATEGORIES.filter((c) => c !== 'All');

  const navLinks = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

  const handleServiceClick = (service) => {
  setDropdownOpen(false);
  setMobileOpen(false);
  navigate('/services');
  onSelectService?.(service);
};

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="cmyk-bar" aria-hidden="true">
          <span className="c" />
          <span className="m" />
          <span className="y" />
          <span className="k" />
        </div>
        <div className="container nav-inner">
          <Link to="/" className="brand-link" aria-label="Harichandra Graphics Home">
            <BrandWordmark variant="dark" size={38} />
          </Link>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <Link to="/" className="nav-link">
              Home
            </Link>

            <div
              className="nav-dropdown-wrap"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={`nav-link nav-dropdown-btn ${dropdownOpen ? 'is-active' : ''}`}
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                <span>Services</span>
                <ChevronDown size={15} className={`nav-chevron ${dropdownOpen ? 'is-open' : ''}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    className="mega-menu"
                    initial={{ opacity: 0, y: 10, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.985 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="mega-menu-head">
                      <div>
                        <span className="mega-kicker">
                          <Sparkles size={13} /> 35 Products &amp; Services
                        </span>
                        <p className="mega-sub">
                          Design, printing, branding and solutions under one roof in Bhosari, Pune.
                        </p>
                      </div>
                      <Link
                        to="/services"
                        className="btn btn-primary btn-sm"
                        onClick={() => setDropdownOpen(false)}
                      >
                        Browse All 35 <ArrowUpRight size={14} />
                      </Link>
                    </div>

                    <div className="mega-grid">
                      {categories.map((cat) => {
                        const items = SERVICES.filter((s) => s.category === cat);
                        return (
                          <div key={cat} className="mega-col">
                            <h4>{cat}</h4>
                            <ul>
                              {items.map((service) => (
                                <li key={service.slug}>
                                  <button
                                    type="button"
                                    onClick={() => handleServiceClick(service)}
                                  >
                                    <span>{service.title}</span>
                                    <ArrowUpRight size={12} />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((item) => (
              <Link key={item.href} to={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <span
              className={`status-pill ${isOpenNow ? 'is-open' : 'is-closed'}`}
              title={`Shop hours: ${BUSINESS.hours.days}, ${BUSINESS.hours.range} IST`}
            >
              <Clock size={12} />
              <span>{isOpenNow ? 'Open · 9–8' : 'Opens 9 AM'}</span>
            </span>

            <a
              href={`tel:+${BUSINESS.contacts[0].phones[0].raw}`}
              className="btn btn-primary btn-sm nav-cta"
            >
              <Phone size={14} />
              <span>Call Shop</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-drawer-head">
                <BrandWordmark variant="dark" size={34} />
                <button
                  type="button"
                  className="mobile-close-btn"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mobile-drawer-body">
                <Link to="/" className="mobile-link" onClick={() => setMobileOpen(false)}>
                 Home
                </Link>

                <div className="mobile-acc">
                  <button
                    type="button"
                    className="mobile-link mobile-acc-btn"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                  >
                    <span>Services (35)</span>
                    <ChevronDown
                      size={18}
                      className={`nav-chevron ${mobileServicesOpen ? 'is-open' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        className="mobile-acc-panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <Link
                         to="/services"
                         className="mobile-sublink mobile-sublink-all"
                         onClick={() => setMobileOpen(false)}
                        >
                          View All 35 Services →
                        </Link>
                        {SERVICES.map((service) => (
                          <button
                            key={service.slug}
                            type="button"
                            className="mobile-sublink"
                            onClick={() => handleServiceClick(service)}
                          >
                            {service.title}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {navLinks.map((item) => (
                 <Link
                  key={item.href}
                  to={item.href}
                  className="mobile-link"
                  onClick={() => setMobileOpen(false)}
                 >
                  {item.label}
                 </Link>
                ))}
              </div>

              <div className="mobile-drawer-foot">
                <div className="mobile-hours">
                  <Clock size={14} />
                  <span>
                    {BUSINESS.hours.label}: {BUSINESS.hours.range}
                  </span>
                </div>
                <a
                  href={`https://wa.me/${BUSINESS.primaryWhatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-wa"
                >
                  WhatsApp Us
                </a>
                <a
                  href={`tel:+${BUSINESS.contacts[0].phones[0].raw}`}
                  className="btn btn-primary"
                >
                  <Phone size={15} /> {BUSINESS.contacts[0].phones[0].display}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
