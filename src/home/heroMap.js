// =====================================================================
// La carte du héros : rejoue une vraie journée de trajets Vélo'v.
//
// Moteur : MapLibre (fond de carte, zoom, déplacement) + deck.gl (les
// trajets, dessinés par la carte graphique, donc fluides même zoomés).
//
// Trois façons de regarder la journée :
//   - « Trajets » : chaque vélo est un point qui roule de sa station de
//     départ à sa station d'arrivée, suivi d'une courte traînée qui
//     s'efface complètement ;
//   - « Grands flux » : les 20 trajets les plus fréquents de l'heure,
//     épaisseur = nombre de trajets, petits points = sens de circulation ;
//   - « Chaleur » : où roulent les vélos en ce moment (carte de densité).
//
// Les trajets suivent les rues si routes.json existe (itinéraires vélo
// calculés sur le serveur avec OSRM), sinon un arc entre les deux stations.
// =====================================================================
import { MapboxOverlay } from '@deck.gl/mapbox';
import { PathLayer, ScatterplotLayer } from '@deck.gl/layers';
import { TripsLayer } from '@deck.gl/geo-layers';
import { HeatmapLayer } from '@deck.gl/aggregation-layers';
import { createBasemap } from '../lib/basemap.js';
import { esc, int } from '../lib/format.js';

const SIM_MIN_PER_SEC = 30;        // 24 h en 48 s
const MAX_DUR = 180;               // trajets de plus de 3 h : non animés
const TRAIL = 7;                   // longueur de la traînée, en minutes simulées
const TOP_FLOWS = 20;

// Couleurs Vélo'v : rouge = mécanique, vert = électrique
const HEAD = { 1: [0, 184, 98], 0: [236, 28, 36] };
const TAIL = { 1: [62, 150, 104, 150], 0: [176, 74, 68, 150] };   // les mêmes, grisées
const GOLD = [255, 184, 28];

function lowerBound(arr, x) {
  let lo = 0, hi = arr.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] < x) lo = mid + 1; else hi = mid; }
  return lo;
}
function upperBound(arr, x) {
  let lo = 0, hi = arr.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] <= x) lo = mid + 1; else hi = mid; }
  return lo;
}

// ---------------------------------------------------------------------
// Itinéraires : polylignes encodées (format Google, précision 5)
// ---------------------------------------------------------------------
function decodePolyline(str, precision = 5) {
  const f = 10 ** precision, out = [];
  let i = 0, lat = 0, lon = 0;
  while (i < str.length) {
    for (const which of [0, 1]) {
      let shift = 0, result = 0, b;
      do { b = str.charCodeAt(i++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      const d = result & 1 ? ~(result >> 1) : result >> 1;
      if (which === 0) lat += d; else lon += d;
    }
    out.push(lon / f, lat / f);
  }
  return out;
}

export function parseRoutes(json) {
  const m = new Map();
  if (!json?.routes) return m;
  const p = json.precision ?? 5;
  for (const [a, b, poly] of json.routes) m.set(a + '-' + b, poly.length ? decodePolyline(poly, p) : null);
  return m;
}

// arc (courbe de Bézier) entre deux points, en degrés corrigés de la latitude
const KX = Math.cos((45.76 * Math.PI) / 180);
function arc(ax, ay, bx, by, bend, n = 10) {
  const dx = (bx - ax) * KX, dy = by - ay;
  const cx = (ax + bx) / 2 - (dy * bend) / KX, cy = (ay + by) / 2 + dx * bend;
  const out = [];
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), v = 1 - u;
    out.push(v * v * ax + 2 * v * u * cx + u * u * bx, v * v * ay + 2 * v * u * cy + u * u * by);
  }
  return out;
}

// longueurs cumulées (0 → 1) le long d'un chemin [lon, lat, lon, lat, ...]
function cumFrac(path) {
  const n = path.length / 2, f = new Float32Array(n);
  let tot = 0;
  for (let i = 1; i < n; i++) {
    const dx = (path[2 * i] - path[2 * i - 2]) * KX, dy = path[2 * i + 1] - path[2 * i - 1];
    tot += Math.hypot(dx, dy); f[i] = tot;
  }
  if (tot > 0) for (let i = 1; i < n; i++) f[i] /= tot;
  else for (let i = 1; i < n; i++) f[i] = i / (n - 1);
  return f;
}

export async function createHeroMap(box, { stations, day, routes = new Map(), onTick, onStationClick, startMinute = 435 }) {
  // ------------------------------------------------------------ données
  const st = new Map(stations.map((s) => [s.n, s]));
  const T = day.trips;
  const pathCache = new Map();
  let routed = 0, total = 0;
  function pathFor(a, b, bend) {
    const key = a + '-' + b;
    let p = pathCache.get(key);
    if (p) return p;
    let coords = routes.get(key);
    if (!coords) { const r = routes.get(b + '-' + a); if (r) { coords = []; for (let i = r.length - 2; i >= 0; i -= 2) coords.push(r[i], r[i + 1]); } }
    if (coords && coords.length >= 4) {
      p = { coords, frac: cumFrac(coords), routed: true };
    } else {
      const A = st.get(a), B = st.get(b);
      const c = arc(A.lon, A.lat, B.lon, B.lat, bend);
      p = { coords: c, frac: cumFrac(c), routed: false };
    }
    pathCache.set(key, p);
    return p;
  }

  // trajets gardés, triés par heure de départ (l'export les trie déjà)
  const trips = [];
  for (let i = 0; i < T.dep.length; i++) {
    const a = T.from[i], b = T.to[i];
    if (a === b || T.dur[i] > MAX_DUR || !st.has(a) || !st.has(b)) continue;
    const bend = (((trips.length * 9301 + 49297) % 233280) / 233280 - 0.5) * 0.3;
    const p = pathFor(a, b, bend);
    total++; if (p.routed) routed++;
    trips.push({ dep: T.dep[i] + ((i * 7919) % 60) / 60, dur: Math.max(1, T.dur[i]), a, b, e: T.e[i] ? 1 : 0, p });
  }
  trips.sort((x, y) => x.dep - y.dep);
  const depArr = Float64Array.from(trips, (t) => t.dep);

  // paquets par heure de départ (on ne dessine que ceux qui peuvent être visibles)
  const chunks = [];
  for (let h = 0; h < 24; h++) {
    const lo = lowerBound(depArr, h * 60), hi = lowerBound(depArr, (h + 1) * 60);
    let V = 0, maxEnd = h * 60;
    for (let k = lo; k < hi; k++) { V += trips[k].p.coords.length / 2; maxEnd = Math.max(maxEnd, trips[k].dep + trips[k].dur); }
    const pos = new Float32Array(V * 2), ts = new Float32Array(V), col = new Uint8Array(V * 4), starts = new Uint32Array(hi - lo);
    let v = 0;
    for (let k = lo; k < hi; k++) {
      const t = trips[k], c = t.p.coords, f = t.p.frac, n = c.length / 2, rgba = TAIL[t.e];
      starts[k - lo] = v;
      pos.set(c, v * 2);
      for (let i = 0; i < n; i++) { ts[v + i] = t.dep + f[i] * t.dur; col.set(rgba, (v + i) * 4); }
      v += n;
    }
    chunks.push({ h, lo, hi, maxEnd, data: { length: hi - lo, startIndices: starts, attributes: {
      getPath: { value: pos, size: 2 }, getTimestamps: { value: ts, size: 1 }, getColor: { value: col, size: 4, normalized: true },
    } } });
  }

  // position d'un trajet à l'instant tt
  function posAt(t, tt, out) {
    const u = Math.min(1, Math.max(0, (tt - t.dep) / t.dur));
    const f = t.p.frac, c = t.p.coords;
    let i = upperBound(f, u) - 1;
    if (i >= f.length - 1) i = f.length - 2;
    if (i < 0) i = 0;
    const span = f[i + 1] - f[i], w = span > 0 ? (u - f[i]) / span : 0;
    out[0] = c[2 * i] + (c[2 * i + 2] - c[2 * i]) * w;
    out[1] = c[2 * i + 1] + (c[2 * i + 3] - c[2 * i + 1]) * w;
    return out;
  }

  // grands flux : par heure, les couples de stations les plus fréquents
  const flowsByHour = [];
  let flowMax = 1;
  for (let h = 0; h < 24; h++) {
    const lo = lowerBound(depArr, h * 60), hi = lowerBound(depArr, (h + 1) * 60), m = new Map();
    for (let k = lo; k < hi; k++) { const key = trips[k].a + '-' + trips[k].b; m.set(key, (m.get(key) || 0) + 1); }
    const list = [...m.entries()].sort((x, y) => y[1] - x[1]).slice(0, TOP_FLOWS)
      .map(([key, c]) => { const [a, b] = key.split('-').map(Number); return { a, b, c, p: pathFor(a, b, 0.12), h }; });
    if (list[0]) flowMax = Math.max(flowMax, list[0].c);
    flowsByHour.push(list);
  }

  // profil de la journée (trajets toutes les 10 minutes) pour la frise
  const profile = new Array(144).fill(0);
  for (const d of T.dep) profile[Math.min(143, Math.floor(d / 10))]++;

  // ------------------------------------------------------------ carte
  const glDiv = document.createElement('div');
  glDiv.className = 'map-gl';
  box.append(glDiv);

  // cadrage initial : le cœur de l'agglomération (5e–95e centiles des stations)
  const q = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(p * (s.length - 1))]; };
  const lons = stations.map((s) => s.lon), lats = stations.map((s) => s.lat);
  const core = [[q(lons, 0.05), q(lats, 0.05)], [q(lons, 0.95), q(lats, 0.95)]];
  const all = [[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]];

  const map = await createBasemap(glDiv, { bounds: core, padding: 24, interactive: true, cooperative: true });
  if (!map) {
    box.insertAdjacentHTML('beforeend', '<p class="map-error">Ton navigateur ne peut pas afficher la carte (WebGL désactivé).</p>');
    return null;
  }
  // bouton « toute la métropole »
  class FitControl {
    onAdd() {
      const div = document.createElement('div');
      div.className = 'maplibregl-ctrl maplibregl-ctrl-group';
      div.innerHTML = '<button type="button" class="fit-all" title="Voir toute la métropole" aria-label="Voir toute la métropole">'
        + '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/></svg></button>';
      let zoomedOut = false;
      div.firstChild.addEventListener('click', () => {
        zoomedOut = !zoomedOut;
        map.fitBounds(zoomedOut ? all : core, { padding: 24, duration: 900 });
        div.firstChild.title = zoomedOut ? 'Revenir au centre' : 'Voir toute la métropole';
      });
      return div;
    }
    onRemove() {}
  }
  map.addControl(new FitControl(), 'top-right');

  // ------------------------------------------------------------ état
  let t = startMinute, playing = true, mode = 'trips', speed = 0.1;
  let active = [], next = 0;
  function rebuild() {
    const lo = lowerBound(depArr, t - MAX_DUR), hi = upperBound(depArr, t);
    active = [];
    for (let k = lo; k < hi; k++) if (trips[k].dep + trips[k].dur + TRAIL > t) active.push(k);
    next = hi;
  }

  const stationData = stations;
  const stationLayer = () => new ScatterplotLayer({
    id: 'stations', data: stationData, getPosition: (s) => [s.lon, s.lat],
    radiusUnits: 'pixels', getRadius: 2.2, getFillColor: [181, 174, 158, 70],
    pickable: true, autoHighlight: true, highlightColor: [255, 184, 28, 255],
  });

  const headBuf = [0, 0];
  let heads = [], heatPts = [], heatAt = -1;

  function tripsLayers() {
    const layers = [];
    for (const c of chunks) {
      const vis = c.data.length > 0 && c.h * 60 <= t + 1 && c.maxEnd + TRAIL >= t;
      layers.push(new TripsLayer({
        id: 'trips-' + c.h, data: c.data, visible: vis, _pathType: 'open', positionFormat: 'XY',
        currentTime: t, trailLength: TRAIL, fadeTrail: true,
        widthUnits: 'pixels', getWidth: 1.6, widthMinPixels: 1.2, capRounded: true, jointRounded: true,
      }));
    }
    heads = [];
    for (const k of active) {
      const tr = trips[k];
      if (tr.dep + tr.dur <= t) continue;
      const p = posAt(tr, t, headBuf);
      heads.push({ x: p[0], y: p[1], e: tr.e });
    }
    layers.push(new ScatterplotLayer({
      id: 'heads', data: heads, getPosition: (d) => [d.x, d.y], getFillColor: (d) => HEAD[d.e],
      radiusUnits: 'meters', getRadius: 28, radiusMinPixels: 1.8, radiusMaxPixels: 5,
      stroked: true, getLineColor: [11, 13, 20, 200], lineWidthUnits: 'pixels', getLineWidth: 0.6,
      updateTriggers: { getPosition: t },
    }));
    return layers;
  }

  function fluxLayers() {
    const h = Math.floor(t / 60) % 24, list = flowsByHour[h];
    const phase = (performance.now() / 1000) % 1;
    const dots = [];
    for (const f of list) {
      const n = 2 + Math.round(4 * Math.sqrt(f.c / flowMax));
      for (let i = 0; i < n; i++) {
        const u = (phase + i / n) % 1;
        const p = posAt({ dep: 0, dur: 1, p: f.p }, u, [0, 0]);
        dots.push({ x: p[0], y: p[1] });
      }
    }
    return [
      new PathLayer({
        id: 'flows', data: list, getPath: (f) => f.p.coords, positionFormat: 'XY', _pathType: 'open',
        getWidth: (f) => 1.5 + 8 * Math.sqrt(f.c / flowMax), widthUnits: 'pixels', capRounded: true, jointRounded: true,
        getColor: (f) => [...GOLD, Math.round(70 + 170 * Math.sqrt(f.c / flowMax))],
        pickable: true, autoHighlight: true, highlightColor: [255, 217, 138, 255],
        updateTriggers: { getWidth: h, getColor: h },
      }),
      new ScatterplotLayer({
        id: 'flow-dots', data: dots, getPosition: (d) => [d.x, d.y], radiusUnits: 'pixels', getRadius: 2.2,
        getFillColor: [11, 13, 20, 230], updateTriggers: { getPosition: phase },
      }),
    ];
  }

  function heatLayers() {
    // échantillonne la position des vélos en circulation sur le dernier quart d'heure
    const key = Math.round(t * 2) / 2;
    if (key !== heatAt) {
      heatAt = key; heatPts = [];
      for (let s = t - 15; s <= t; s += 0.5) {
        const lo = lowerBound(depArr, s - MAX_DUR), hi = upperBound(depArr, s);
        for (let k = lo; k < hi; k++) {
          const tr = trips[k];
          if (tr.dep + tr.dur <= s) continue;
          const p = posAt(tr, s, headBuf);
          heatPts.push([p[0], p[1]]);
        }
      }
    }
    return [new HeatmapLayer({
      id: 'heat', data: heatPts, getPosition: (d) => d, getWeight: 1, radiusPixels: 18, intensity: 1, threshold: 0.03,
      colorRange: [[20, 40, 70], [38, 78, 128], [64, 130, 190], [140, 150, 120], [230, 170, 40], [255, 205, 100]],
      updateTriggers: { getPosition: heatAt },
    })];
  }

  const overlay = new MapboxOverlay({
    interleaved: false,
    layers: [],
    getCursor: ({ isHovering }) => (isHovering ? 'pointer' : 'grab'),
    getTooltip: ({ object, layer }) => {
      if (!object || !layer) return null;
      if (layer.id === 'stations') return { html: `<b>${esc(object.name)}</b><br><span>Voir la fiche de la station</span>`, className: 'map-tip' };
      if (layer.id === 'flows') {
        const A = st.get(object.a), B = st.get(object.b);
        return { html: `<b>${esc(A.name)} → ${esc(B.name)}</b><br><span>${int(object.c)} trajets entre ${object.h} h et ${object.h + 1} h</span>`, className: 'map-tip' };
      }
      return null;
    },
    onClick: ({ object, layer }) => {
      if (object && layer?.id === 'stations') onStationClick?.(object.n);
    },
  });
  map.addControl(overlay);

  function render() {
    const layers = [stationLayer()];
    if (mode === 'trips') layers.push(...tripsLayers());
    else if (mode === 'flux') layers.push(...fluxLayers());
    else layers.push(...heatLayers());
    overlay.setProps({ layers });
  }

  // ------------------------------------------------------------ boucle
  let last = performance.now(), raf = 0, visible = true;
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (visible) {
      if (playing) {
        t += dt * SIM_MIN_PER_SEC * speed;
        if (t >= 1440) { t = 0; rebuild(); }
        const hi = upperBound(depArr, t);
        for (let k = next; k < hi; k++) active.push(k);
        next = hi;
        active = active.filter((k) => trips[k].dep + trips[k].dur + TRAIL > t);
      }
      render();
      onTick?.(t, upperBound(T.dep, t));
    }
    raf = requestAnimationFrame(loop);
  }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); });
  io.observe(box);
  rebuild();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { playing = false; t = 8.5 * 60; rebuild(); }
  raf = requestAnimationFrame(loop);

  return {
    get playing() { return playing; },
    get mode() { return mode; },
    get time() { return t; },
    profile,
    routedShare: total ? routed / total : 0,
    isFallback: !!map.isFallback,
    toggle() { playing = !playing; last = performance.now(); return playing; },
    play() { playing = true; last = performance.now(); },
    pause() { playing = false; },
    setTime(m) { t = Math.max(0, Math.min(1439.9, m)); rebuild(); onTick?.(t, upperBound(T.dep, t)); },
    setMode(m) { mode = m; },
    setSpeed(f) { speed = f; },
    destroy() { cancelAnimationFrame(raf); io.disconnect(); map.remove(); },
  };
}

