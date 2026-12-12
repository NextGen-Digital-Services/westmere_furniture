import { useState, useEffect } from 'react';
import { useMediaQuery } from './useMediaQuery';

/**
 * Smoothly animate a numeric counter from 0 to target when active.
 */
export function useCounter(target, active = true, durationMs = 1100) {
  const prefersReduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const numericTarget = Number(target) || 0;
  const [value, setValue] = useState(prefersReduced ? numericTarget : 0);

  useEffect(() => {
    if (!active) return;
    if (prefersReduced || durationMs <= 0) {
      setValue(numericTarget);
      return;
    }

    let frameId;
    let startTime = null;

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(numericTarget * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [numericTarget, active, durationMs, prefersReduced]);

  return value;
}
