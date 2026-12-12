import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { useMediaQuery } from '../hooks/useMediaQuery';

export function Preloader() {
  const { settings } = useStore();
  const prefersReduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [show, setShow] = useState(() => {
    try {
      return !window.sessionStorage.getItem('atelier_preloader_seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return;
    const duration = prefersReduced ? 300 : 1250;
    const timer = setTimeout(() => {
      setShow(false);
      try {
        window.sessionStorage.setItem('atelier_preloader_seen', '1');
      } catch {
        // Ignore storage error
      }
    }, duration);
    return () => clearTimeout(timer);
  }, [show, prefersReduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#231913',
            color: '#F5EFE6',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.8rem',
            padding: '1.5rem'
          }}
        >
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3.4rem)',
              letterSpacing: '0.08em',
              textAlign: 'center'
            }}
          >
            {settings.brandName}
          </motion.span>
          <motion.span
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            style={{
              width: '120px',
              height: '1px',
              backgroundColor: '#B08D57',
              transformOrigin: 'center'
            }}
          />
          <motion.span
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#B08D57',
              textAlign: 'center'
            }}
          >
            {settings.tagline}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
