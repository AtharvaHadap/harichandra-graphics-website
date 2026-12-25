import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Mail, Phone, X, MessageSquare } from 'lucide-react';
import { BUSINESS } from '../data/siteData';

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fab-wrap">
      <AnimatePresence>
        {open && (
          <motion.div
            className="fab-menu"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <a
              href={`https://wa.me/${BUSINESS.primaryWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="fab-item fab-wa"
            >
              <MessageCircle size={17} />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={`tel:+${BUSINESS.contacts[0].phones[0].raw}`}
              className="fab-item"
            >
              <Phone size={16} />
              <span>Call +91 95884 20074</span>
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="fab-item">
              <Mail size={16} />
              <span>Send an email</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`fab-trigger ${open ? 'is-open' : ''}`}
        aria-label={open ? 'Close contact options' : 'Open contact options'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} /> : <MessageSquare size={22} />}
      </button>
    </div>
  );
}
