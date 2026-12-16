import { skylineSVG } from './skyline.js';
import { icon } from './icons.js';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Anime les éléments (barres, courbes, fleuves) quand ils entrent à l'écran.
export function revealOnScroll(root = document) {
  const els = root.querySelectorAll('[data-reveal]');
  const show = (el) => {
    el.classList.add('in');
    if (!reduced()) el.querySelectorAll('animateMotion').forEach((a) => { try { a.beginElement(); } catch { /* SMIL absent */ } });
  };
  if (!('IntersectionObserver' in window)) { els.forEach(show); return; }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
  }, { threshold: 0.25 });
  els.forEach((e) => io.observe(e));
}

// ---------------------------------------------------------------------
// La confluence, carte tournée d'un quart de tour (le courant va vers la
// droite) : le Rhône (large, à l'est) arrive par le haut, la Saône (plus
// fine, à l'ouest) par le bas,
// serpentent puis se rejoignent ; un pictogramme marque le chapitre au
// point de confluence, et un petit Vélo'v longe les quais.
// ---------------------------------------------------------------------
const BIKE = `<g class="rider" transform="translate(-12 -27)">
  <path d="M2 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0M16 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0M12 19v-4l-3 -3l5 -4l2 3h3M13.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;

let uid = 0;
export function confluence({ icon: ico = 'bike', merge = 700, flip = false, color = 'var(--gold)' } = {}) {
  const id = `cf${uid++}`;
  const m = merge, y = 46;
  const w = (k) => (flip ? -k : k);   // inverse les méandres d'un séparateur à l'autre
  const TOP =  /* Rhône */ `M0 ${y - 30} C ${m * 0.16} ${y - 30 + w(-18)}, ${m * 0.3} ${y - 8 + w(10)}, ${m * 0.47} ${y - 18 + w(4)} S ${m * 0.8} ${y - 34 + w(-6)}, ${m} ${y}`;
  const BOTTOM = /* Saône */ `M0 ${y + 30} C ${m * 0.2} ${y + 30 + w(16)}, ${m * 0.36} ${y + 6 + w(-8)}, ${m * 0.54} ${y + 20 + w(-4)} S ${m * 0.84} ${y + 34 + w(6)}, ${m} ${y}`;
  const after = `M${m} ${y} C ${m + 140} ${y}, ${m + 200} ${y + w(16)}, ${m + 330} ${y + w(14)} S ${1320 - 120} ${y - w(12)}, 1320 ${y - w(4)}`;
  const ride = `${TOP.replace(/^M0/, 'M0')} ${after.replace(/^M[\d.]+ [\d.]+/, '')}`;
  return `
<div class="confluence" data-reveal aria-hidden="true">
<svg viewBox="0 0 1320 96" style="color: ${color}">
  <defs><linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#2E5F8F"/><stop offset=".85" stop-color="#2E5F8F"/><stop offset="1" stop-color="#2E5F8F" stop-opacity="0"/></linearGradient></defs>
  <path d="${TOP}" fill="none" stroke="#2E5F8F" stroke-width="3.5"/>
  <path d="${BOTTOM}" fill="none" stroke="#2E5F8F" stroke-width="2"/>
  <path d="${after}" fill="none" stroke="url(#${id}g)" stroke-width="5"/>
  <path class="current" d="${TOP}" fill="none" stroke="#7FB2EA" stroke-width="1.4"/>
  <path class="current slow" d="${BOTTOM}" fill="none" stroke="#7FB2EA" stroke-width="1.1"/>
  <path class="current" d="${after}" fill="none" stroke="#7FB2EA" stroke-width="1.6"/>
  <text x="14" y="${y - 36}" class="cf-label">Rhône</text>
  <text x="14" y="${y + 52}" class="cf-label">Saône</text>
  <g transform="translate(${m} ${y})">
    <circle r="19" fill="#0B0D14" stroke="currentColor" stroke-width="1.5"/>
    <g transform="translate(-11 -11)" class="cf-ico">${icon(ico, { size: 22 })}</g>
  </g>
  <g class="cf-bike" style="color: var(--gold)">${BIKE}<animateMotion dur="7s" begin="indefinite" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".35 0 .25 1" path="${ride}"/></g>
</svg></div>`;
}

export const skyline = () => `<div class="skyline">${skylineSVG}</div>`;
