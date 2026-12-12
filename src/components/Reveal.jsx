import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Reveal({ children, delay = 0, className = '', style = {} }) {
  const { ref, isVisible, prefersReduced } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
