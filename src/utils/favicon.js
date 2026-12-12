import { getInitialsMonogram } from './format';

/**
 * Update the browser tab favicon to a clean monogram derived from the current brand name.
 */
export function updateMonogramFavicon(brandName) {
  const monogram = getInitialsMonogram(brandName);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#3A2A21"/><rect x="5" y="5" width="54" height="54" fill="none" stroke="#B08D57" stroke-width="1.5"/><text x="32" y="41" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#F5EFE6">${monogram}</text></svg>`;
  const encoded = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  const link = document.getElementById('dynamic-favicon');
  if (link) {
    link.setAttribute('href', encoded);
  }
}
