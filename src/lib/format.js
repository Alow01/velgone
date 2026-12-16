// Mise en forme à la française
const nf0 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

// espace fine insécable (U+202F) -> espace insécable classique : toutes les polices l'ont
const sp = (t) => t.replace(/\u202f/g, '\u00a0');
export const int = (n) => sp(nf0.format(Math.round(n)));
export const dec = (n) => sp(nf1.format(n));
export const signed = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + nf1.format(Math.abs(n));
export const pct = (n) => nf1.format(n) + ' %';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function clock(min) {
  const m = Math.floor(min) % 1440;
  return String(Math.floor(m / 60)).padStart(2, '0') + ' h ' + String(m % 60).padStart(2, '0');
}

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

// "2026-11-21" -> "samedi 21 novembre"
export function longDate(iso, withDay = true) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (withDay ? DAYS[dt.getUTCDay()] + ' ' : '') + d + (d === 1 ? 'er' : '') + ' ' + MONTHS[m - 1];
}
// "2026-10-28" -> "28 octobre 2026"
export const fullDate = (iso) => longDate(iso, false) + ' ' + iso.slice(0, 4);
