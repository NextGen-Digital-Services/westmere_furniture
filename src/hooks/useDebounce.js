import { useState, useEffect } from 'react';

/**
 * Debounce any changing value by delayMs milliseconds.
 */
export function useDebounce(value, delayMs = 280) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
