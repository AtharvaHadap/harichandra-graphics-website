import { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/siteData';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'ID Cards',
    details: '',
  });
  const [previewMsg, setPreviewMsg] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildMessage = () => {
    const lines = [
      `Hi Harichandra Graphics,`,
      `I would like an enquiry for: ${form.service}`,
    ];
    if (form.name.trim()) lines.push(`Name: ${form.name.trim()}`);
    if (form.phone.trim()) lines.push(`Phone: ${form.phone.trim()}`);
    if (form.details.trim()) lines.push(`Details: ${form.details.trim()}`);
    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = buildMessage();
    setPreviewMsg(message);
  };

  const whatsappDraftUrl = previewMsg
    ? `https://wa.me/${BUSINESS.primaryWhatsapp}?text=${encodeURIComponent(previewMsg)}`
    : `https://wa.me/${BUSINESS.primaryWhatsapp}`;

  return (
    <section id="contact" className="section contact-cobalt-section">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow eyebrow-amber">Visit us</span>
              <h2 className="section-title">Our shop, timings and contact</h2>
              <p className="section-lead">
                Walk in with your idea or send it on WhatsApp. We will confirm price and delivery
                time.
              </p>
            </div>
            <a
              href={BUSINESS.mapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-dark"
            >
              <span>Get Directions</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </Reveal>

        <div className="contact-grid">
          {/* Left: Structured Contact Cards with left accent bars */}
          <Reveal className="contact-info-col">
            <div className="contact-card">
              <div className="contact-card-head">
                <MapPin size={18} />
                <h3>Address</h3>
              </div>
              <p>
                <strong>{BUSINESS.name}</strong>
                <br />
                {BUSINESS.address.line1}
                <br />
                {BUSINESS.address.line2}
              </p>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-inline-link"
              >
                Open in Google Maps <ExternalLink size={13} />
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-card-head">
                <Clock size={18} />
                <h3>Timings</h3>
              </div>
              <p>
                <strong>{BUSINESS.hours.days}</strong>
                <br />
                {BUSINESS.hours.range}
              </p>
            </div>

            <div className="contact-card">
              <div className="contact-card-head">
                <Phone size={18} />
                <h3>Call or WhatsApp</h3>
              </div>
              <div className="contact-people">
                {BUSINESS.contacts.map((person) => (
                  <div key={person.name} className="contact-person">
                    <span className="contact-person-name">{person.name}</span>
                    <div className="contact-person-numbers">
                      {person.phones.map((phone) => (
                        <div key={phone.raw} className="contact-phone-row">
                          <a href={`tel:+${phone.raw}`} className="contact-phone-link">
                            {phone.display}
                          </a>
                          {phone.whatsapp && (
                            <a
                              href={`https://wa.me/${phone.raw}`}
                              target="_blank"
                              rel="noreferrer"
                              className="contact-wa-chip"
                            >
                              <MessageCircle size={12} /> WhatsApp
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="contact-email-row">
                <Mail size={14} />
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </div>
            </div>
          </Reveal>

          {/* Right: Integrated Enquiry Form (honest frontend demo + WhatsApp handoff) */}
          <Reveal delay={0.1} className="contact-form-col">
            <div className="enquiry-panel">
              <div className="enquiry-head">
                <h3>Quick enquiry on WhatsApp</h3>
                <p>
                  Fill your requirement below to prepare a ready-to-send WhatsApp enquiry message.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="enquiry-form">
                <div className="form-row-2">
                  <label className="form-field">
                    <span>Your name</span>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Patil"
                      required
                    />
                  </label>
                  <label className="form-field">
                    <span>Phone</span>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 ..."
                      required
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span>Service</span>
                  <select name="service" value={form.service} onChange={handleChange}>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className="form-field">
                  <span>Details (size, quantity)</span>
                  <textarea
                    name="details"
                    rows={4}
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Share approximate size, quantity, material, or deadline..."
                  />
                </label>

                <button type="submit" className="btn btn-primary btn-block">
                  <Send size={16} />
                  <span>Prepare Enquiry Message</span>
                </button>

                <p className="form-demo-note">
                  Beta demo form: nothing is stored or submitted to a backend server. Submitting
                  generates a WhatsApp draft you can send directly to the shop.
                </p>
              </form>

              {previewMsg && (
                <div className="enquiry-preview" role="status">
                  <div className="enquiry-preview-head">
                    <CheckCircle2 size={16} />
                    <span>Enquiry draft ready</span>
                  </div>
                  <pre>{previewMsg}</pre>
                  <a
                    href={whatsappDraftUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-wa btn-block"
                  >
                    <MessageCircle size={16} />
                    <span>Send on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Embedded Google Map */}
        <Reveal delay={0.14}>
          <div className="map-frame-wrap">
            <iframe
              title="Harichandra Graphics Location Map — Bhosari Industrial Estate, Pune"
              src={BUSINESS.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
