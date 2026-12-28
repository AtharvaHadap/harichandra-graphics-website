
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import symbolLogo from '../assets/harichandra-symbol.png';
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

        

          <div className="intro-center">
            <motion.div
              className="intro-logo"
              initial={{ x: -180, opacity: 0, rotate: -180, scale: 0.4 }}
              animate={{ x: 0, opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            >
             <svg
  width="172"
  height="172"
  viewBox="0 0 692 692"
  style={{ overflow: 'visible' }}
  aria-hidden="true"
>
  <defs>
    <mask id="intro-main-logo-mask">
      <rect width="692" height="692" fill="white" />
      {[
        [226, 9, 14],
        [326, 34, 14],
        [250, 68, 23],
        [362, 65, 23],
        [196, 82, 15],
        [307, 74, 15],
        [272, 111, 12],
        [214, 125, 23],
        [325, 122, 29],
        [172, 139, 15],
        [160, 195, 28],
        [216, 218, 29],
      ].map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y + 104}
          r={r}
          fill="black"
        />
      ))}
    </mask>
  </defs>

  <image
    href={symbolLogo}
    width="692"
    height="484"
    y="104"
    mask="url(#intro-main-logo-mask)"
  />

  {[
    [226, 9, 10],
    [326, 34, 10],
    [250, 68, 19],
    [362, 65, 19],
    [196, 82, 11],
    [307, 74, 12],
    [272, 111, 9],
    [214, 125, 19],
    [325, 122, 25],
    [172, 139, 12],
    [160, 195, 24],
    [216, 218, 25],
  ].map(([x, y, r], i) => (
    <motion.circle
      key={i}
      cx={x}
      cy={y + 104}
      r={r}
      fill="#F472AD"
      animate={{
        y: [0, -30 - (i % 3) * 12, 0],
        x: [0, -12 - (i % 4) * 5, 0],
        opacity: [1, 0.65, 1],
      }}
      transition={{
        duration: 1.8 + (i % 3) * 0.3,
        delay: 1.3 + i * 0.06,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  ))}
</svg>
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
