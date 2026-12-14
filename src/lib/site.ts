export function isPanelPage() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.includes('panel');
}

export function isGrcPage() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.includes('grc');
}

export function homeHref() {
  if (isPanelPage()) return './';
  return '#top';
}

export function sectionHref(hash: `#${string}`) {
  return isPanelPage() || isGrcPage() ? `./${hash}` : hash;
}

export function panelHref() {
  return isPanelPage() ? '#formulaire' : './panel.html';
}

export function grcHref() {
  return isGrcPage() ? '#top' : './grc.html';
}

export const GRC_SECTION_IDS = [
  'probleme',
  'fonctionnement',
  'salesforce',
  'darija',
  'cas-crc',
  'securite',
  'faq',
  'contact',
] as const;
