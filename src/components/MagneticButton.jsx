import { useRef, useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';

export function MagneticButton({ children, strength = 0.25, style = {}, className = '' }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const prefersReduced = useMediaQuery('(prefers-reduced-motion: reduce)');

  const active = canHover && !prefersReduced;

  const handleMove = (e) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleLeave = () => {
    if (active) setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        display: 'inline-block',
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 0.35s ease' : 'transform 0.08s linear',
        ...style
      }}
    >
      {children}
    </div>
  );
}
