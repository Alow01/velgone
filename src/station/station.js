import '../styles.css';
import { load } from '../lib/data.js';
import { int, dec, pct, esc, longDate, fullDate } from '../lib/format.js';
import { createBasemap, maplibregl } from '../lib/basemap.js';
import { icon } from '../lib/icons.js';

const SITE = __SITE__;
const $ = (id) => document.getElementById(id);
const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

let stations = [], stats = {}, byN = new Map(), total = 0, current = null;
let map = null, marker = null;

// ---------------------------------------------------------------- graphiques heure par heure
// 24 colonnes dans un SVG de 960 de large ; au survol (ou au toucher) d'une
// colonne, une infobulle donne le détail de l'heure.
const CW = 960 / 24, BASE = 210;
const hourLabel = (h) => `${h} h – ${h + 1} h`;
const ticks = () => [0, 6, 12, 18].map((h) => `<text x="${h * CW + 4}" y="240" fill="#8C8575" font-size="20">${h} h</text>`).join('')
  + '<text x="958" y="240" text-anchor="end" fill="#8C8575" font-size="20">24 h</text>';

function hourlySVG(dep, arr) {
  const max = Math.max(...dep, ...arr, 1);
  const bars = dep.map((d, h) => {
    const x = h * CW, hd = d / max * 190, ha = arr[h] / max * 190;
    return `<rect x="${(x + 4).toFixed(1)}" y="${(BASE - hd).toFixed(1)}" width="${(CW / 2 - 5).toFixed(1)}" height="${hd.toFixed(1)}" rx="2" fill="#6E8FB8"/>
      <rect x="${(x + CW / 2 + 1).toFixed(1)}" y="${(BASE - ha).toFixed(1)}" width="${(CW / 2 - 5).toFixed(1)}" height="${ha.toFixed(1)}" rx="2" fill="#FFB81C"/>`;
  }).join('');
  return `<svg viewBox="0 0 960 248" role="img" aria-label="Départs et arrivées moyens par heure">
    <rect class="hover-col" x="0" y="0" width="${CW}" height="${BASE}" fill="#FFFFFF" opacity="0"/>
    ${bars}<line x1="0" y1="${BASE}" x2="960" y2="${BASE}" stroke="#232838"/>${ticks()}</svg>`;
}

// remplissage : vélos électriques (vert) + mécaniques (rouge) + places libres, sur la capacité
function occupancySVG(o, cap) {
  const top = Math.max(cap || 0, ...o.bikes.map((b) => b ?? 0), 1);
  const k = 190 / top;
  const bars = o.bikes.map((b, h) => {
    if (b == null) return '';
    const e = Math.min(o.elec[h] ?? 0, b), m = b - e, x = h * CW + 4, w = CW - 8;
    const free = Math.max(0, top - b);
    let y = BASE;
    const seg = (v, fill, extra = '') => { const hh = v * k; y -= hh; return hh > 0.2 ? `<rect x="${x}" y="${y.toFixed(1)}" width="${w}" height="${hh.toFixed(1)}" fill="${fill}"${extra}/>` : ''; };
    return seg(e, '#00A859') + seg(m, '#E30613') + seg(free, '#1C2232');
  }).join('');
  return `<svg viewBox="0 0 960 248" role="img" aria-label="Vélos présents et places libres, en moyenne, heure par heure">
    <rect class="hover-col" x="0" y="0" width="${CW}" height="${BASE}" fill="#FFFFFF" opacity="0"/>
    ${bars}<line x1="0" y1="${BASE - top * k}" x2="960" y2="${BASE - top * k}" stroke="#2E3445"/>
    <text x="956" y="${BASE - top * k - 8}" text-anchor="end" fill="#8C8575" font-size="18">${int(top)} places</text>
    <line x1="0" y1="${BASE}" x2="960" y2="${BASE}" stroke="#232838"/>${ticks()}</svg>`;
}

function attachHover(box, tipHtml) {
  const svg = box.querySelector('svg'), col = svg.querySelector('.hover-col');
  const tip = document.createElement('div');
  tip.className = 'chart-tip';
  tip.hidden = true;
  box.append(tip);
  const show = (ev) => {
    const r = svg.getBoundingClientRect();
    const h = Math.max(0, Math.min(23, Math.floor((ev.clientX - r.left) / r.width * 24)));
    col.setAttribute('x', h * CW);
    col.setAttribute('opacity', '0.05');
    tip.innerHTML = tipHtml(h);
    tip.hidden = false;
    const bx = box.getBoundingClientRect();
    const cx = r.left - bx.left + (h + 0.5) / 24 * r.width;
    tip.style.left = Math.max(8, Math.min(bx.width - tip.offsetWidth - 8, cx - tip.offsetWidth / 2)) + 'px';
  };
  svg.addEventListener('pointermove', show);
  svg.addEventListener('pointerdown', show);
  svg.addEventListener('pointerleave', () => { tip.hidden = true; col.setAttribute('opacity', '0'); });
}

function profile(s) {
  const sum = (a, h0, h1) => a.slice(h0, h1 + 1).reduce((x, y) => x + y, 0);
  const mDep = sum(s.h_dep, 7, 9), mArr = sum(s.h_arr, 7, 9);
  if (mArr > mDep * 1.3) return ['building-skyscraper', 'Station de destination', 'Les vélos arrivent le matin et repartent le soir.'];
  if (mDep > mArr * 1.3) return ['sunrise', 'Station de quartier', 'Elle se vide le matin quand on part travailler, et se remplit le soir.'];
  return ['arrows-exchange', 'Station de passage', 'Autant de départs que d’arrivées, toute la journée.'];
}

// ---------------------------------------------------------------- carte
const EMPTY = { type: 'FeatureCollection', features: [] };

async function initMap() {
  const box = $('station-map');
  map = await createBasemap(box, { center: [4.84, 45.76], zoom: 12, interactive: true, cooperative: true });
  if (!map) { box.innerHTML = '<p class="note" style="padding: 16px">La carte n’a pas pu se charger.</p>'; return; }
  map.addSource('all', { type: 'geojson', data: {
    type: 'FeatureCollection',
    features: stations.map((s) => ({ type: 'Feature', id: s.n, properties: { n: s.n, name: s.name }, geometry: { type: 'Point', coordinates: [s.lon, s.lat] } })),
  } });
  map.addSource('lines', { type: 'geojson', data: EMPTY });
  map.addSource('dests', { type: 'geojson', data: EMPTY });
  map.addSource('sel', { type: 'geojson', data: EMPTY });
  map.addLayer({ id: 'all', type: 'circle', source: 'all', paint: {
    'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 2.5, 15, 6],
    'circle-color': ['case', ['boolean', ['feature-state', 'hover'], false], '#FFB81C', '#8C8575'],
    'circle-opacity': ['case', ['boolean', ['feature-state', 'hover'], false], 1, 0.55],
  } });
  map.addLayer({ id: 'lines', type: 'line', source: 'lines', layout: { 'line-cap': 'round' }, paint: {
    'line-color': '#FFB81C', 'line-opacity': 0.75, 'line-width': ['interpolate', ['linear'], ['get', 'w'], 0, 1.5, 30, 8],
  } });
  map.addLayer({ id: 'dests', type: 'circle', source: 'dests', paint: {
    'circle-radius': 6, 'circle-color': '#FFD98A', 'circle-stroke-color': '#0B0D14', 'circle-stroke-width': 2,
  } });
  map.addLayer({ id: 'sel-halo', type: 'circle', source: 'sel', paint: { 'circle-radius': 26, 'circle-color': '#FFB81C', 'circle-opacity': 0.18, 'circle-blur': 0.6 } });
  map.addLayer({ id: 'sel', type: 'circle', source: 'sel', paint: {
    'circle-radius': 9, 'circle-color': '#FFB81C', 'circle-stroke-color': '#0B0D14', 'circle-stroke-width': 3,
  } });

  // survol : nom de la station ; clic : on l'ouvre
  const popup = new maplibregl.Popup({ closeButton: false, closeOnClick: false, className: 'map-tip-popup', offset: 10 });
  let hovered = null;
  map.on('mousemove', 'all', (e) => {
    const f = e.features[0];
    if (hovered !== null) map.setFeatureState({ source: 'all', id: hovered }, { hover: false });
    hovered = f.id;
    map.setFeatureState({ source: 'all', id: hovered }, { hover: true });
    map.getCanvas().style.cursor = 'pointer';
    popup.setLngLat(f.geometry.coordinates).setHTML(`<b>${esc(f.properties.name)}</b>`).addTo(map);
  });
  map.on('mouseleave', 'all', () => {
    if (hovered !== null) map.setFeatureState({ source: 'all', id: hovered }, { hover: false });
    hovered = null; map.getCanvas().style.cursor = ''; popup.remove();
  });
  map.on('click', 'all', (e) => { select(Number(e.features[0].properties.n)); });
}

function updateMap(st, s) {
  if (!map) return;
  const dests = s.dests.map(([n, p]) => [byN.get(n), p]).filter(([d]) => d);
  map.getSource('sel').setData({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [st.lon, st.lat] } });
  map.getSource('dests').setData({ type: 'FeatureCollection', features: dests.map(([d]) => ({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [d.lon, d.lat] } })) });
  map.getSource('lines').setData({ type: 'FeatureCollection', features: dests.map(([d, p]) => ({
    type: 'Feature', properties: { w: p }, geometry: { type: 'LineString', coordinates: [[st.lon, st.lat], [d.lon, d.lat]] },
  })) });
  const el = document.createElement('div');
  el.className = 'st-marker';
  el.innerHTML = `${icon('map-pin')}<span>${esc(st.name)}</span>`;
  marker?.remove();
  marker = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, -10] }).setLngLat([st.lon, st.lat]).addTo(map);
  const pts = [[st.lon, st.lat], ...dests.map(([d]) => [d.lon, d.lat])];
  const lons = pts.map((c) => c[0]), lats = pts.map((c) => c[1]);
  map.fitBounds([[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]], { padding: { top: 70, bottom: 40, left: 50, right: 50 }, maxZoom: 15, duration: 800 });
}

// ---------------------------------------------------------------- fiche
function select(n, { updateHash = true } = {}) {
  const st = byN.get(n), s = stats[String(n)];
  if (!st || !s) return;
  current = n;
  if (updateHash) history.replaceState(null, '', '#' + n);
  document.title = `${st.name} · Ma station · ${SITE.name}`;
  const balance = s.arr - s.dep;
  const dmax = Math.max(...s.dests.map((d) => d[1]), 1);
  const [pIco, pTitle, pText] = profile(s);

  $('fiche-head').innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 6px">
      <p class="eyebrow">${icon('map-pin')} Station n° ${st.n}${st.cap ? ` · ${st.cap} bornettes` : ''}</p>
      <h2>${esc(st.name)}</h2>
    </div>
    <span class="pill">${icon(s.rank <= 3 ? 'crown' : 'trophy')}<span>${s.rank === 1 ? 'N° 1 de Lyon' : `${s.rank}<sup>e</sup> sur ${total} stations`}</span></span>`;

  $('fiche-side').innerHTML = `
    <div class="kpis">
      <div class="kpi"><span class="k">${icon('arrow-up-right')} Départs par jour</span><span class="v">${int(s.dep)}</span></div>
      <div class="kpi"><span class="k">${icon('arrow-down-left')} Arrivées par jour</span><span class="v">${int(s.arr)}</span><span class="d">${balance > 2 ? 'elle reçoit plus qu’elle n’envoie' : balance < -2 ? 'elle envoie plus qu’elle ne reçoit' : 'à l’équilibre'}</span></div>
      <div class="kpi"><span class="k">${icon('bolt')} Part d’électrique</span><span class="v green">${pct(s.elec)}</span><span class="d">des départs</span></div>
      <div class="kpi"><span class="k">${icon('clock')} Trajet type</span><span class="v">${int(s.med_dur)} min</span><span class="d">durée médiane</span></div>
    </div>
    <div class="card dests">
      <h3>${icon('route')} Où vont ses vélos</h3>
      ${s.dests.map(([dn, p]) => `
        <button type="button" class="dest" data-n="${dn}">
          <span class="dest-row"><span>${esc(byN.get(dn)?.name ?? dn)}</span><span class="num muted">${pct(p)}</span></span>
          <span class="track" style="height: 6px"><span class="fill" style="width: ${(p / dmax * 100).toFixed(0)}%; background: var(--gold-soft); transform: none; display: block"></span></span>
        </button>`).join('') || '<p class="note">Pas assez de trajets pour le dire.</p>'}
      <p class="note">Clique sur une destination, ou sur n’importe quel point de la carte, pour ouvrir sa fiche.</p>
    </div>`;

  const o = s.occ;
  const mean = (a) => { const v = a.filter((x) => x != null); return v.length ? v.reduce((p, q) => p + q, 0) / v.length : 0; };
  $('fiche-day').innerHTML = `
    <div class="charts">
      <div class="card day-card">
        <div class="chart-head">
          <h3>${icon('clock')} Sa journée type</h3>
          <div class="legend" style="font-size: 13px"><span><i class="swatch sq" style="background: #6E8FB8"></i>Départs</span><span><i class="swatch sq" style="background: var(--gold)"></i>Arrivées</span></div>
        </div>
        <div class="chart" id="chart-flow">${hourlySVG(s.h_dep, s.h_arr)}</div>
        <p class="profile-line">${icon(pIco)}<b>${pTitle}.</b> ${pText}</p>
      </div>
      ${o ? `
      <div class="card day-card">
        <div class="chart-head">
          <h3>${icon('bike')} Vélos et places libres</h3>
          <div class="legend" style="font-size: 13px"><span><i class="swatch sq" style="background: var(--green)"></i>Électriques</span><span><i class="swatch sq" style="background: var(--red)"></i>Mécaniques</span><span><i class="swatch sq" style="background: #1C2232; border: 1px solid #2E3445"></i>Places libres</span></div>
        </div>
        <div class="chart" id="chart-occ">${occupancySVG(o, st.cap)}</div>
        <p class="occ-line">En moyenne <b>${dec(mean(o.bikes))} vélos</b> posés${st.cap ? ` sur ${st.cap} places` : ''}. Vide <b>${pct(o.empty_pct ?? 0)}</b> du temps, pleine <b>${pct(o.full_pct ?? 0)}</b>.</p>
      </div>` : ''}
    </div>
    <div class="teaser" style="margin-top: 24px">
      <div class="teaser-ico" aria-hidden="true">${icon('chart-bar')}</div>
      <div style="display: flex; flex-direction: column; gap: 6px; max-width: 760px; flex: 1 1 320px">
        <p class="eyebrow">Bientôt</p>
        <h3 class="serif" style="margin: 0; font-weight: 500; font-size: 24px">Combien de vélos demain à 8 h ?</h3>
        <p style="margin: 0; color: var(--text-2)">Une prévision construite à partir des flux de la station, des tournées de régulation et de la météo.</p>
      </div>
    </div>`;
  attachHover($('chart-flow'), (h) => `<b>${hourLabel(h)}</b><br>${dec(s.h_dep[h])} départs · ${dec(s.h_arr[h])} arrivées<br><span>en moyenne, chaque jour</span>`);
  if (o) {
    attachHover($('chart-occ'), (h) => {
      if (o.bikes[h] == null) return `<b>${hourLabel(h)}</b><br>pas de relevé`;
      const b = o.bikes[h], e = Math.min(o.elec[h] ?? 0, b);
      return `<b>${hourLabel(h)}</b><br>${dec(b)} vélos en moyenne<br><span class="green">${dec(e)} électriques</span> · <span class="red">${dec(b - e)} mécaniques</span>`
        + (st.cap ? `<br>${dec(Math.max(0, st.cap - b))} places libres` : '')
        + `<br><span>vide ${pct(o.empty[h] ?? 0)} du temps · pleine ${pct(o.full[h] ?? 0)}</span>`;
    });
  }
  updateMap(st, s);
  renderResults($('q').value);
}

function renderResults(q) {
  const box = $('results');
  let list;
  if (!q.trim()) {
    list = [...stations].sort((a, b) => (stats[a.n]?.rank ?? 1e9) - (stats[b.n]?.rank ?? 1e9)).slice(0, 8);
  } else {
    const nq = norm(q.trim());
    list = stations.filter((s) => norm(s.name).includes(nq) || String(s.n).startsWith(nq)).slice(0, 14);
  }
  box.innerHTML = list.length
    ? (q.trim() ? '' : '<span class="chips-label">Les plus utilisées :</span>')
      + list.map((s) => `<button type="button" class="chip" data-n="${s.n}" aria-pressed="${s.n === current}">${esc(s.name)}</button>`).join('')
    : '<span class="muted">Aucune station trouvée.</span>';
}

async function main() {
  let summary;
  [stations, stats, summary] = await Promise.all([load('stations.json'), load('station_stats.json'), load('summary.json')]);
  stations = stations.filter((s) => stats[String(s.n)]);
  byN = new Map(stations.map((s) => [s.n, s]));
  total = stations.length;
  $('search-ico').innerHTML = icon('search');
  $('updated').innerHTML = (summary.sample ? '<span class="sample-badge">Données d’exemple</span> ' : '')
    + `Données du ${fullDate(summary.period.start)} au ${fullDate(summary.period.end)} · mises à jour le ${longDate(summary.generated_at, false)}.`;

  const q = $('q');
  q.addEventListener('input', () => renderResults(q.value));
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-n]');
    if (b) select(Number(b.dataset.n));
  });
  await initMap();
  const fromHash = Number(location.hash.slice(1));
  const first = byN.has(fromHash) ? fromHash : [...stations].sort((a, b) => stats[a.n].rank - stats[b.n].rank)[0]?.n;
  if (first != null) select(first);
  window.addEventListener('hashchange', () => { const n = Number(location.hash.slice(1)); if (byN.has(n) && n !== current) select(n, { updateHash: false }); });
}

main().catch((e) => { console.error(e); $('fiche-head').innerHTML = '<p class="note">Les données n’ont pas pu être chargées.</p>'; });
