// Fond de carte : style sombre d'OpenFreeMap (gratuit, sans clé, données
// OpenStreetMap), recoloré aux couleurs du site. Si le style ne charge pas
// (réseau coupé, service indisponible), on bascule sur un fond minimal
// (Saône et Rhône dessinés à la main) : la carte reste utilisable.
// Sans WebGL, aucune carte n'est possible : on renvoie null.
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const STYLE_URL = 'https://tiles.openfreemap.org/styles/dark';

const C = {
  bg: '#0B0D14',
  water: '#10243A',
  waterway: '#173A5E',
  road: '#171B28',
  roadMajor: '#20263A',
  building: '#0F121B',
  green: '#0D1410',
  label: '#7D7768',
  labelHalo: '#0B0D14',
};

// Emprise de toutes les stations Vélo'v (de Neuville-sur-Saône à Vénissieux)
export const LYON_BOUNDS = [[4.77, 45.69], [4.97, 45.89]];

// Tracé approximatif de la Saône et du Rhône (fond de secours)
const RIVERS = [
  [[4.846, 45.89], [4.832, 45.86], [4.818, 45.83], [4.812, 45.80], [4.815, 45.785], [4.818, 45.772], [4.827, 45.764], [4.827, 45.755], [4.822, 45.744], [4.818, 45.735], [4.819, 45.729]],
  [[4.97, 45.80], [4.93, 45.795], [4.885, 45.79], [4.862, 45.783], [4.845, 45.775], [4.840, 45.763], [4.838, 45.750], [4.833, 45.738], [4.826, 45.728], [4.819, 45.715], [4.812, 45.69]],
];
const FALLBACK_STYLE = {
  version: 8,
  sources: {
    rivers: { type: 'geojson', data: { type: 'FeatureCollection', features: RIVERS.map((c, i) => ({ type: 'Feature', properties: { w: i ? 1 : 0.6 }, geometry: { type: 'LineString', coordinates: c } })) } },
  },
  layers: [
    { id: 'bg', type: 'background', paint: { 'background-color': C.bg } },
    { id: 'rivers', type: 'line', source: 'rivers', layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': C.waterway, 'line-width': ['interpolate', ['exponential', 2], ['zoom'], 10, ['*', 3, ['get', 'w']], 16, ['*', 60, ['get', 'w']]] } },
  ],
};

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

// Recolore chaque couche selon ce qu'elle représente (schéma OpenMapTiles).
function restyle(style) {
  const keepLabels = new Set(['place', 'water_name']);
  for (const l of style.layers) {
    const src = l['source-layer'] || '';
    const id = l.id || '';
    l.paint = l.paint || {};
    l.layout = l.layout || {};
    if (l.type === 'background') { l.paint['background-color'] = C.bg; continue; }
    if (l.type === 'symbol') {
      if (!keepLabels.has(src) || /country|state|continent|ocean/.test(id)) { l.layout.visibility = 'none'; continue; }
      l.paint['text-color'] = C.label;
      l.paint['text-halo-color'] = C.labelHalo;
      l.paint['text-halo-width'] = 1.2;
      delete l.paint['icon-color'];
      continue;
    }
    if (src === 'water' && l.type === 'fill') { l.paint['fill-color'] = C.water; l.paint['fill-opacity'] = 1; continue; }
    if (src === 'waterway' && l.type === 'line') { l.paint['line-color'] = C.waterway; continue; }
    if (src === 'transportation' && l.type === 'line') {
      const major = /motorway|trunk|primary|secondary/.test(id);
      l.paint['line-color'] = major ? C.roadMajor : C.road;
      continue;
    }
    if (src === 'building') {
      if (l.type === 'fill') { l.paint['fill-color'] = C.building; l.paint['fill-outline-color'] = C.building; }
      if (l.type === 'fill-extrusion') l.layout.visibility = 'none';
      continue;
    }
    if ((src === 'park' || src === 'landcover' || src === 'landuse') && l.type === 'fill') {
      l.paint['fill-color'] = C.green; l.paint['fill-opacity'] = 0.6; continue;
    }
    if (src === 'boundary' || src === 'aeroway') { l.layout.visibility = 'none'; continue; }
  }
  return style;
}

let stylePromise = null;
function getStyle() {
  stylePromise ??= (async () => {
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), 6000);
    try {
      const r = await fetch(STYLE_URL, { signal: ctl.signal });
      if (!r.ok) throw new Error(String(r.status));
      return { style: restyle(await r.json()), fallback: false };
    } catch {
      return { style: FALLBACK_STYLE, fallback: true };
    } finally { clearTimeout(to); }
  })();
  return stylePromise.then(({ style, fallback }) => ({ style: structuredClone(style), fallback }));
}

/**
 * Crée une carte dans `container`. Résout avec la carte prête, ou null sans WebGL.
 * options : center [lon, lat], zoom, bounds [[w,s],[e,n]], padding,
 *           interactive (glisser + zoom, sans rotation ni inclinaison),
 *           cooperative (molette = Ctrl + molette, deux doigts sur mobile : la page défile normalement)
 */
export async function createBasemap(container, { center, zoom, bounds, padding = 30, interactive = false, cooperative = false, minZoom = 9.5, maxZoom = 17 } = {}) {
  if (!hasWebGL()) return null;
  const { style, fallback } = await getStyle();
  return new Promise((resolve) => {
    let map;
    try {
      map = new maplibregl.Map({
        container, style, center, zoom, interactive, minZoom, maxZoom,
        maxBounds: [[4.45, 45.55], [5.30, 46.02]],
        dragRotate: false, pitchWithRotate: false, touchPitch: false,
        cooperativeGestures: interactive && cooperative,
        attributionControl: { compact: true, customAttribution: fallback ? 'Fond simplifié' : undefined },
        fadeDuration: 0,
        locale: {
          'CooperativeGesturesHandler.WindowsHelpText': 'Ctrl + molette pour zoomer',
          'CooperativeGesturesHandler.MacHelpText': '⌘ + molette pour zoomer',
          'CooperativeGesturesHandler.MobileHelpText': 'Deux doigts pour déplacer la carte',
          'NavigationControl.ZoomIn': 'Zoomer',
          'NavigationControl.ZoomOut': 'Dézoomer',
        },
      });
    } catch { resolve(null); return; }
    if (interactive) {
      map.touchZoomRotate.disableRotation();
      map.keyboard.disableRotation();
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    }
    if (bounds) map.fitBounds(bounds, { padding, duration: 0 });
    map.isFallback = fallback;
    const timer = setTimeout(() => resolve(map), 8000); // le fond ne bloque jamais l'animation
    map.once('load', () => { clearTimeout(timer); resolve(map); });
  });
}

export { maplibregl };
