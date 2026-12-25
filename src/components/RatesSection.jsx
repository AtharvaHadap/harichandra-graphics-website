import { MessageCircle, Info } from 'lucide-react';
import { POPULAR_RATES, RATES_NOTE, BUSINESS } from '../data/siteData';
import { Reveal, StaggerGrid, StaggerItem } from './Reveal';

export function RatesSection() {
  return (
    <section id="rates" className="section section-white rates-section">
      <div className="container">
        <div className="rates-layout">
          <Reveal className="rates-intro">
            <span className="eyebrow">Popular rates</span>
            <h2 className="section-title">Starting rates for common jobs</h2>
            <p className="section-lead">
              Transparent starting guidance for everyday printing and fabrication needs before you
              even call.
            </p>
            <div className="rates-note-box">
              <Info size={18} className="rates-note-icon" aria-hidden="true" />
              <p>{RATES_NOTE}</p>
            </div>
            <a
              href={`https://wa.me/${BUSINESS.primaryWhatsapp}?text=${encodeURIComponent(
                'Hi, please confirm the rate for my printing requirement.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-wa"
            >
              <MessageCircle size={16} />
              <span>Confirm quote on WhatsApp</span>
            </a>
          </Reveal>

          <StaggerGrid className="rates-table-card" stagger={0.04}>
            <div className="rates-table-head">
              <span>Service / Job</span>
              <span>Indicative Rate</span>
            </div>
            {POPULAR_RATES.map((rate, idx) => (
              <StaggerItem key={rate.item} className="rates-row" y={14}>
                <div className="rates-row-name">
                  <span className="rates-row-idx">{String(idx + 1).padStart(2, '0')}</span>
                  <span>{rate.item}</span>
                </div>
                <span className="rates-row-price">{rate.price}</span>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
