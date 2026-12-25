import { ArrowRight, MessageCircle, Mail, Phone, Clock, MapPin } from 'lucide-react';
import { BrandWordmark } from './BrandLogo';
import { BUSINESS, SERVICES, FOOTER_POPULAR_SLUGS } from '../data/siteData';

export function Footer({ onSelectService }) {
  const popularServices = FOOTER_POPULAR_SLUGS.map((slug) =>
    SERVICES.find((s) => s.slug === slug)
  ).filter(Boolean);

  return (
    <footer className="site-footer">
      {/* Bottom Conversion Banner */}
      <div className="footer-cta-band">
        <div className="container footer-cta-inner">
          <div>
            <h2>Need something else printed or made?</h2>
            <p>
              Rubber stamps, acrylic LED boards, brass letters, laser engraving, T-shirts, mugs and
              more.
            </p>
          </div>
          <div className="footer-cta-actions">
            <a href="#services" className="btn btn-primary">
              <span>View all 35 services</span>
              <ArrowRight size={16} />
            </a>
            <a
              href={`https://wa.me/${BUSINESS.primaryWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-wa"
            >
              <MessageCircle size={16} />
              <span>WhatsApp us</span>
            </a>
          </div>
        </div>
      </div>

      <div className="cmyk-bar" aria-hidden="true">
        <span className="c" />
        <span className="m" />
        <span className="y" />
        <span className="k" />
      </div>

      <div className="container footer-main">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <BrandWordmark variant="dark" size={40} />
            <p className="footer-tagline">{BUSINESS.tagline}</p>
            <p className="footer-subline">{BUSINESS.subline}</p>
            <div className="footer-rating-pill">
              <span>★ {BUSINESS.justdial.rating} on Justdial</span>
              <span>·</span>
              <span>{BUSINESS.justdial.ratingCount} ratings</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Pages</h4>
            <ul>
              <li><a href="#top">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services (35)</a></li>
              <li><a href="#rates">Popular Rates</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Popular services</h4>
            <ul>
              {popularServices.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    className="footer-service-btn"
                    onClick={() => onSelectService?.(service)}
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Visit and call</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={14} aria-hidden="true" />
                <span>
                  {BUSINESS.address.line1}
                  <br />
                  {BUSINESS.address.line2}
                </span>
              </li>
              <li>
                <Clock size={14} aria-hidden="true" />
                <span>
                  Open daily · {BUSINESS.hours.range}
                </span>
              </li>
              <li>
                <Phone size={14} aria-hidden="true" />
                <span>
                  <a href="tel:+919588420074">+91 95884 20074</a>
                  <br />
                  <a href="tel:+918421160551">+91 84211 60551</a>
                  <br />
                  <a href="tel:+919730945808">+91 97309 45808</a>
                </span>
              </li>
              <li>
                <Mail size={14} aria-hidden="true" />
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{BUSINESS.copyright}</p>
          <p className="footer-beta-tag">Beta Redesign Preview · Harichandra Graphics, Bhosari</p>
        </div>
      </div>
    </footer>
  );
}
