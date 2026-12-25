import { Check, MessageCircle, ArrowRight } from 'lucide-react';
import { FEATURED_ID_CARD, SERVICES } from '../data/siteData';
import { STUDIO_IMAGES } from '../data/images';
import { Reveal } from './Reveal';

export function IdCardSpotlight({ onSelectService }) {
  const idCardService = SERVICES.find((s) => s.slug === 'id-cards');

  return (
    <section className="section section-dark bg-grid-dark spotlight-section">
      <div className="container">
        <div className="spotlight-grid">
          <Reveal x={-24} y={0} className="spotlight-media-col">
            <div className="spotlight-frame">
              <img
                src={STUDIO_IMAGES.stationery}
                alt="Corporate ID cards, lanyards, and printed identity materials"
                className="spotlight-img"
              />
              <div className="spotlight-float-badge">
                <span className="spotlight-float-kicker">Indicative rate</span>
                <span className="spotlight-float-price">₹80 / piece</span>
                <span className="spotlight-float-sub">Lanyards from ₹25 / pc</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} x={24} y={0} className="spotlight-copy-col">
            <span className="eyebrow eyebrow-magenta">{FEATURED_ID_CARD.eyebrow}</span>
            <h2 className="section-title">{FEATURED_ID_CARD.heading}</h2>
            <p className="spotlight-desc">{FEATURED_ID_CARD.description}</p>

            <ul className="spotlight-list">
              {FEATURED_ID_CARD.bullets.map((bullet) => (
                <li key={bullet}>
                  <span className="spotlight-check" aria-hidden="true">
                    <Check size={14} />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="spotlight-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => idCardService && onSelectService?.(idCardService)}
              >
                <span>ID card details</span>
                <ArrowRight size={16} />
              </button>
              <a
                href={FEATURED_ID_CARD.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-wa"
              >
                <MessageCircle size={16} />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
