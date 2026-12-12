import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { MagneticButton } from '../MagneticButton';

export function HeroSection() {
  const { settings } = useStore();
  const prefersReduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { hero } = settings;

  const lines = [hero.headlineLine1, hero.headlineLine2, hero.headlineItalic].filter(Boolean);

  return (
    <section
      style={{
        position: 'relative',
        minHeight: 'clamp(540px, 86vh, 840px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'var(--espresso)',
        color: 'var(--ivory)'
      }}
    >
      {/* Full-bleed Hero Image with slow Ken-Burns scale */}
      <motion.img
        src={hero.image}
        alt={`${settings.brandName} flagship interior`}
        initial={prefersReduced ? false : { scale: 1.0 }}
        animate={prefersReduced ? false : { scale: 1.07 }}
        transition={{ duration: 16, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center'
        }}
      />

      {/* Solid Flat Scrim (no gradient) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(35, 25, 19, 0.56)'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingBlock: '4.5rem' }}>
        <div style={{ maxWidth: '720px', display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            {hero.eyebrow}
          </motion.span>

          <h1
            className="hero-headline"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-3xl)',
              fontWeight: 400,
              lineHeight: 1.02
            }}
          >
            {lines.map((line, idx) => (
              <span key={idx} style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span
                  initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.12 * idx, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: 'block' }}
                >
                  {idx === lines.length - 1 ? <em>{line}</em> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 0.92, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            style={{
              fontSize: 'clamp(1rem, 1.15vw, 1.16rem)',
              maxWidth: '540px',
              color: 'var(--ivory)'
            }}
          >
            {hero.subtext}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', paddingTop: '0.35rem' }}
          >
            <MagneticButton>
              <Link to={hero.ctaLink || '/shop'} className="btn btn--primary">
                <span>{hero.ctaText || 'Explore Collection'}</span>
                <ArrowRight size={16} />
              </Link>
            </MagneticButton>
            <Link to="/custom-furniture" className="btn btn--outline-light">
              Request Custom Quote
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#collections-section"
        aria-label="Scroll to collections"
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          color: 'var(--ivory)',
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.3rem',
          fontSize: '0.68rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          opacity: 0.82
        }}
      >
        <span>Scroll</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}
