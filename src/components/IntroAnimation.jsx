
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandMark } from './BrandLogo';
import { BUSINESS } from '../data/siteData';

export function IntroAnimation({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 4600);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="intro-atmosphere" />
          <div className="intro-grid" />

          <motion.div
            className="intro-light intro-light-one"
            animate={{ x: ['-15%', '15%', '-15%'], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <motion.div
            className="intro-light intro-light-two"
            animate={{ x: ['15%', '-15%', '15%'], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          <motion.div
            className="intro-orbit"
            initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          />

          <div className="intro-center">
            <motion.div
              className="intro-logo"
              initial={{ x: -180, opacity: 0, rotate: -180, scale: 0.4 }}
              animate={{ x: 0, opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            >
              <BrandMark size={132} />
            </motion.div>

            <div className="intro-wordmark">
              <motion.div
                className="intro-name"
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.3, ease: 'easeInOut', delay: 1.35 }}
              >
                <span>{BUSINESS.wordmarkPrimary}</span>
                <span className="intro-name-accent">
                  {BUSINESS.wordmarkAccent}
                </span>
              </motion.div>

              <motion.div
                className="intro-tagline"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 2.5 }}
              >
                CREATIVITY IN EVERY PRINT
              </motion.div>
            </div>
          </div>

          <motion.div
            className="intro-color-sweep"
            initial={{ x: '-110%', skewX: -20 }}
            animate={{ x: '110%', skewX: -20 }}
            transition={{ duration: 1.5, delay: 0.8, ease: 'easeInOut' }}
          />

          <motion.div
            className="intro-bottom-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 2.8 }}
          />

          <motion.div
            className="intro-caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 3.1, duration: 0.8 }}
          >
            DESIGN · PRINT · CREATE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
