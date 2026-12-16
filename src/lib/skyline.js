// =====================================================================
// La silhouette de Lyon, caricaturée, vue depuis la Croix-Rousse (vers
// le sud) : à gauche la Part-Dieu et ses trois tours (To-Lyon au toit
// plat, le Crayon et sa pyramide, Incity et sa coiffe en biseau surmontée
// d'un long mât), le Rhône, la Presqu'île (l'Opéra au bord du Rhône),
// la Saône, puis le Vieux Lyon et la colline de Fourvière avec sa
// basilique et la tour métallique.
// Échelle : 1 unité ≈ 1 mètre de hauteur. Les fenêtres allumées sont
// tirées au hasard (toujours le même) mais uniquement DANS les bâtiments.
// =====================================================================

const W = 1440, GROUND = 228, H = 266;
const RHONE = [470, 578];
const SAONE = [940, 1004];

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const r = rng(20261215);

const C = {
  back: '#141929',    // arrière-plan (tours secondaires)
  mid: '#192032',     // immeubles
  tower: '#1D2539',   // les trois tours
  hill: '#131A2A',    // colline
  tree: '#17202F',    // arbres de la colline
  edge: '#2C3550',    // arêtes éclairées
  steel: '#4A5677',   // tour métallique
  light: '#FFB81C',
  light2: '#FFD98A',
  water: '#10243A',
  river: '#2E5F8F',
};

const parts = [];
const windows = [];

function lightUp(x, y0, w, y1, density, { cw = 7, ch = 9, ww = 3, wh = 4 } = {}) {
  for (let y = y0 + 2; y + wh <= y1; y += ch) {
    for (let xx = x + 3; xx + ww <= x + w - 2; xx += cw) {
      if (r() < density) windows.push([xx, y, ww, wh]);
    }
  }
}

function block(x, w, h, { fill = C.mid, base = GROUND, roof = 'flat', density = 0.28 } = {}) {
  const top = base - h;
  if (roof === 'mansard') parts.push(`<path d="M${x} ${base}V${top + 6}L${x + 4} ${top}H${x + w - 4}L${x + w} ${top + 6}V${base}Z" fill="${fill}"/>`);
  else if (roof === 'gable') parts.push(`<path d="M${x} ${base}V${top + 7}L${x + w / 2} ${top - 2}L${x + w} ${top + 7}V${base}Z" fill="${fill}"/>`);
  else parts.push(`<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${fill}"/>`);
  lightUp(x, top + (roof === 'flat' ? 4 : 9), w, base - 6, density);
}

// rangée d'immeubles bas entre x0 et x1
function row(x0, x1, hMin, hMax, opts = {}) {
  let x = x0;
  while (x < x1 - 6) {
    const w = Math.min(10 + Math.floor(r() * 12), x1 - x);
    block(x, w, hMin + Math.floor(r() * (hMax - hMin)), { roof: r() < 0.55 ? 'mansard' : 'flat', ...opts });
    x += w + 1;
  }
}

// ---------------------------------------------------------------- Part-Dieu
function partDieu() {
  row(0, 150, 22, 44, { density: 0.2 });
  // tours secondaires, en retrait (Oxygène, Swiss Life…)
  parts.push(`<path d="M150 ${GROUND}V${GROUND - 96}L178 ${GROUND - 108}V${GROUND}Z" fill="${C.back}"/>`);
  lightUp(152, GROUND - 92, 24, GROUND - 6, 0.22);
  parts.push(`<rect x="182" y="${GROUND - 70}" width="22" height="70" fill="${C.back}"/>`);
  lightUp(182, GROUND - 66, 22, GROUND - 6, 0.2);
  row(204, 228, 30, 50, { density: 0.22 });

  // To-Lyon (170 m) : grand prisme sombre, façade plissée, toit plat
  const tl = 230, tw = 46;
  parts.push(`<path d="M${tl} ${GROUND}V${GROUND - 170}H${tl + tw}V${GROUND}Z" fill="${C.tower}"/>`);
  parts.push(`<path d="M${tl + 15} ${GROUND - 168}V${GROUND}M${tl + 31} ${GROUND - 168}V${GROUND}" stroke="#151B2B" stroke-width="1.5"/>`);
  parts.push(`<path d="M${tl} ${GROUND - 170}H${tl + tw}" stroke="${C.edge}" stroke-width="1.5"/>`);
  lightUp(tl, GROUND - 166, tw, GROUND - 8, 0.36);
  row(278, 300, 34, 54, { density: 0.25 });

  // le Crayon (165 m) : cylindre de 142 m + pyramide de 23 m
  const cx = 302, cw = 40;
  parts.push(`<defs><linearGradient id="sk-cyl" x1="0" x2="1"><stop offset="0" stop-color="#161D2E"/><stop offset=".55" stop-color="#232B42"/><stop offset="1" stop-color="#151B2B"/></linearGradient></defs>`);
  parts.push(`<rect x="${cx}" y="${GROUND - 142}" width="${cw}" height="142" fill="url(#sk-cyl)"/>`);
  parts.push(`<path d="M${cx + 2} ${GROUND - 142}L${cx + cw / 2} ${GROUND - 165}L${cx + cw - 2} ${GROUND - 142}Z" fill="#2A2F45"/>`);
  parts.push(`<path d="M${cx + cw / 2} ${GROUND - 165}L${cx + cw - 2} ${GROUND - 142}" stroke="#8A6A2A" stroke-width="1.2"/>`);
  lightUp(cx + 2, GROUND - 138, cw - 4, GROUND - 8, 0.4, { cw: 6 });
  windows.push([cx + cw / 2 - 1.5, GROUND - 152, 3, 4, 1]);
  row(344, 366, 36, 56, { density: 0.25 });

  // Incity (200 m) : 170 m, coiffe en biseau (demi-pyramide), mât de ~30 m
  const ix = 368, iw = 36;
  parts.push(`<path d="M${ix} ${GROUND}V${GROUND - 150}L${ix + iw} ${GROUND - 172}V${GROUND}Z" fill="${C.tower}"/>`);
  parts.push(`<path d="M${ix} ${GROUND - 150}L${ix + iw} ${GROUND - 172}" stroke="${C.edge}" stroke-width="1.5"/>`);
  parts.push(`<path d="M${ix + iw / 2} ${GROUND - 161}V${GROUND - 202}" stroke="${C.edge}" stroke-width="2"/>`);
  lightUp(ix, GROUND - 146, iw, GROUND - 8, 0.42);
  windows.push([ix + iw / 2 - 1.5, GROUND - 204, 3, 3, 1]);      // balise du mât
  // le long du Rhône : immeubles des quais
  row(406, RHONE[0] - 2, 34, 52, { density: 0.3 });
}

// ---------------------------------------------------------------- Presqu'île
function presquile() {
  let x = RHONE[1] + 3;
  // l'Opéra, au bord du Rhône : bloc et verrière en demi-cylindre
  block(x, 52, 46, { density: 0.3 });
  parts.push(`<path d="M${x + 2} ${GROUND - 46}A24 24 0 0 1 ${x + 50} ${GROUND - 46}Z" fill="${C.mid}"/>`);
  parts.push(`<path d="M${x + 6} ${GROUND - 48}A20 20 0 0 1 ${x + 46} ${GROUND - 48}" fill="none" stroke="#8A6A2A" stroke-width="1.5"/>`);
  x += 54;
  row(x, x + 50, 30, 46, { density: 0.3 });
  x += 52;
  // l'Hôtel-Dieu : grand dôme
  block(x, 48, 44, { density: 0.25 });
  parts.push(`<rect x="${x + 14}" y="${GROUND - 58}" width="20" height="14" fill="${C.mid}"/><path d="M${x + 12} ${GROUND - 58}Q${x + 24} ${GROUND - 84} ${x + 36} ${GROUND - 58}Z" fill="${C.mid}"/><path d="M${x + 24} ${GROUND - 81}V${GROUND - 90}" stroke="${C.mid}" stroke-width="2"/>`);
  x += 50;
  row(x, x + 46, 30, 46, { density: 0.3 });
  x += 48;
  // Saint-Nizier : deux flèches
  block(x, 30, 40, { roof: 'gable', density: 0.1 });
  parts.push(`<path d="M${x + 2} ${GROUND - 34}V${GROUND - 58}L${x + 7} ${GROUND - 88}L${x + 12} ${GROUND - 58}V${GROUND - 34}Z" fill="${C.mid}"/><path d="M${x + 18} ${GROUND - 34}V${GROUND - 54}L${x + 23} ${GROUND - 80}L${x + 28} ${GROUND - 54}V${GROUND - 34}Z" fill="${C.mid}"/>`);
  x += 32;
  row(x, SAONE[0] - 2, 28, 48, { density: 0.3 });
}

// ---------------------------------------------------------------- Fourvière
const PLATEAU = 104;
const HILL0 = SAONE[1] + 2, HILL1 = 1168;     // la pente
function hillY(x) {
  if (x <= HILL0) return GROUND;
  if (x < HILL1) {
    const u = (x - HILL0) / (HILL1 - HILL0);
    return GROUND - (GROUND - PLATEAU) * (0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, u * 1.08)));
  }
  if (x <= 1350) return PLATEAU;
  const u = (x - 1350) / (W - 1350);
  return PLATEAU + 30 * u * u;
}

function fourviere() {
  // la colline
  let d = `M${HILL0} ${GROUND}`;
  for (let x = HILL0 + 2; x <= W; x += 3) d += `L${x} ${hillY(x).toFixed(1)}`;
  parts.push(`<path d="${d}L${W} ${H}L${HILL0} ${H}Z" fill="${C.hill}"/>`);

  // les jardins de la pente : un manteau d'arbres qui épouse le profil
  for (let x = HILL0 + 30; x < HILL1 + 30; x += 6 + r() * 5) {
    const rr = 5 + r() * 5;
    parts.push(`<circle cx="${x.toFixed(1)}" cy="${(hillY(x) + rr * 0.45).toFixed(1)}" r="${rr.toFixed(1)}" fill="${C.tree}"/>`);
  }
  // quelques maisons nichées dans les arbres (montée du Gourguillon…)
  for (const [x, depth] of [[1046, 22], [1074, 30], [1092, 14], [1112, 26], [1132, 18]]) {
    const base = hillY(x) + depth;
    parts.push(`<path d="M${x} ${base}V${base - 12}L${x + 5} ${base - 17}L${x + 10} ${base - 12}V${base}Z" fill="${C.mid}"/>`);
    windows.push([x + 3, base - 9, 3, 4]);
  }

  // le Vieux Lyon au pied de la colline, et la cathédrale Saint-Jean
  let x = SAONE[1] + 3;
  while (x < 1084) {
    if (x >= 1020 && x < 1032) {
      parts.push(`<path d="M${x} ${GROUND}V${GROUND - 52}H${x + 9}V${GROUND - 62}H${x + 15}V${GROUND - 48}H${x + 25}V${GROUND - 62}H${x + 31}V${GROUND - 52}H${x + 40}V${GROUND}Z" fill="${C.mid}"/>`);
      parts.push(`<circle cx="${x + 20}" cy="${GROUND - 36}" r="5" fill="none" stroke="#8A6A2A" stroke-width="1.2"/>`);
      x += 41; continue;
    }
    const w = 8 + Math.floor(r() * 6);
    block(x, w, 32 + Math.floor(r() * 16), { roof: 'gable', density: 0.34 });
    x += w + 1;
  }

  // Basilique Notre-Dame de Fourvière, posée sur le plateau (~86 m de long)
  const b = 1182, base = PLATEAU + 1;
  const tower = (tx) => {
    const top = base - 50, w = 15;
    let crenel = '';
    for (let i = 0; i < 4; i++) crenel += `<rect x="${tx + i * 4}" y="${top - 4}" width="2.6" height="4"/>`;
    return `<rect x="${tx}" y="${top}" width="${w}" height="50"/><rect x="${tx - 1.5}" y="${top + 6}" width="${w + 3}" height="3"/>${crenel}`;
  };
  parts.push(`<g fill="${C.mid}">
    <rect x="${b}" y="${base - 30}" width="86" height="30"/>
    <path d="M${b + 12} ${base - 30}L${b + 20} ${base - 36}H${b + 66}L${b + 74} ${base - 30}Z"/>
    ${tower(b - 4)}${tower(b + 75)}
    <rect x="${b - 30}" y="${base - 20}" width="26" height="20"/>
    <rect x="${b - 24}" y="${base - 42}" width="11" height="22"/>
    <path d="M${b - 25} ${base - 42}Q${b - 18.5} ${base - 52} ${b - 12} ${base - 42}Z"/>
  </g>`);
  // la Vierge dorée sur le clocher de la chapelle
  parts.push(`<circle cx="${b - 18.5}" cy="${base - 55}" r="4" fill="${C.light}" opacity=".12"/><path d="M${b - 18.5} ${base - 58}V${base - 52}" stroke="${C.light}" stroke-width="1.8" stroke-linecap="round"/>`);
  for (let i = 0; i < 6; i++) windows.push([b + 14 + i * 10, base - 22, 3, 9]);
  windows.push([b + 2, base - 38, 3, 5], [b + 81, base - 38, 3, 5]);

  // la tour métallique (85 m) : treillis effilé, cabine, antenne
  const t = 1318, tb = PLATEAU + 2, top = tb - 70;
  const half = (y) => 3 + 11 * ((y - top) / (tb - top)) ** 1.4;      // demi-largeur selon la hauteur
  let lattice = `M${t - half(tb)} ${tb}L${t - half(top)} ${top}M${t + half(tb)} ${tb}L${t + half(top)} ${top}`;
  const levels = [tb, tb - 16, tb - 30, tb - 42, tb - 52, tb - 61, top];
  for (let i = 0; i < levels.length - 1; i++) {
    const y0 = levels[i], y1 = levels[i + 1];
    lattice += `M${t - half(y0)} ${y0}L${t + half(y1)} ${y1}M${t + half(y0)} ${y0}L${t - half(y1)} ${y1}M${t - half(y1)} ${y1}H${t + half(y1)}`;
  }
  parts.push(`<path d="M${t - half(tb)} ${tb}L${t - half(top)} ${top}H${t + half(top)}L${t + half(tb)} ${tb}Z" fill="${C.back}" opacity=".6"/>`);
  parts.push(`<path d="${lattice}" stroke="${C.steel}" stroke-width="1.1" fill="none"/>`);
  parts.push(`<rect x="${t - 7}" y="${top - 9}" width="14" height="9" fill="${C.mid}" stroke="${C.steel}" stroke-width="1"/>`);
  parts.push(`<path d="M${t} ${top - 9}V${top - 30}" stroke="${C.steel}" stroke-width="1.6"/>`);
  windows.push([t - 4, top - 6, 2.5, 3], [t + 1.5, top - 6, 2.5, 3], [t - 1, top - 33, 2, 3, 1]);

  // le plateau : Saint-Just, Point-du-Jour
  for (let x2 = 1362; x2 < W - 8; x2 += 12 + Math.floor(r() * 8)) {
    const w = 9 + Math.floor(r() * 5), bs = Math.max(hillY(x2), hillY(x2 + w)) + 3;
    block(x2, w, 12 + Math.floor(r() * 10), { fill: C.mid, base: bs, roof: 'gable', density: 0.25 });
  }
  for (let x2 = 1140; x2 < 1176; x2 += 7) parts.push(`<circle cx="${x2}" cy="${PLATEAU + 1}" r="${5 + (x2 % 3)}" fill="${C.tree}"/>`);
}

// ---------------------------------------------------------------- fleuves et ponts
function rivers() {
  const out = [`<defs><linearGradient id="sk-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.water}"/><stop offset="1" stop-color="${C.water}" stop-opacity="0"/></linearGradient></defs>`];
  for (const [x0, x1, name] of [[...RHONE, 'Rhône'], [...SAONE, 'Saône']]) {
    const mid = (x0 + x1) / 2, w = x1 - x0;
    // un lit aux berges arrondies, qui se fond dans la nuit
    out.push(`<path d="M${x0 - 3} ${GROUND}C${x0 + 4} ${GROUND}, ${x0 + 6} ${GROUND + 6}, ${x0 + 12} ${GROUND + 8}C${x0 + w * 0.3} ${GROUND + 12}, ${x0 + w * 0.3} ${H}, ${mid} ${H}C${x1 - w * 0.3} ${H}, ${x1 - w * 0.3} ${GROUND + 12}, ${x1 - 12} ${GROUND + 8}C${x1 - 6} ${GROUND + 6}, ${x1 - 4} ${GROUND}, ${x1 + 3} ${GROUND}Z" fill="url(#sk-water)"/>`);
    // un pont en arches
    const n = w > 80 ? 4 : 3, span = w / n;
    let arches = '';
    for (let i = 0; i < n; i++) arches += `M${x0 + i * span} ${GROUND - 1}Q${x0 + (i + 0.5) * span} ${GROUND - 10} ${x0 + (i + 1) * span} ${GROUND - 1}`;
    out.push(`<rect x="${x0 - 2}" y="${GROUND - 13}" width="${w + 4}" height="3" rx="1" fill="${C.mid}"/><path d="${arches}" fill="none" stroke="${C.mid}" stroke-width="3"/>`);
    for (let i = 1; i < n * 2; i++) out.push(`<circle cx="${(x0 + i * span / 2).toFixed(1)}" cy="${GROUND - 15}" r="1.2" fill="${C.light2}" opacity=".8"/>`);
    // reflets des réverbères
    for (let i = 1; i < n * 2; i += 2) {
      const xx = x0 + i * span / 2;
      out.push(`<path d="M${(xx - 4).toFixed(1)} ${GROUND + 5}h8M${(xx - 2).toFixed(1)} ${GROUND + 9}h4" stroke="${C.light}" stroke-opacity=".35" stroke-width="1"/>`);
    }
    out.push(`<path d="M${x0 + 16} ${GROUND + 14}h${w * 0.25}M${mid + 4} ${GROUND + 18}h${w * 0.2}" stroke="${C.river}" stroke-opacity=".8" stroke-width="1"/>`);
    out.push(`<text x="${mid}" y="${H - 8}" text-anchor="middle" fill="#7FB2EA" font-family="Fraunces Variable, Georgia, serif" font-style="italic" font-size="13">${name}</text>`);
  }
  out.push(`<path d="M0 ${GROUND}H${RHONE[0] - 3}M${RHONE[1] + 3} ${GROUND}H${SAONE[0] - 3}" stroke="${C.edge}" stroke-width="1"/>`);
  return out.join('');
}

partDieu();
presquile();
fourviere();

const lights = windows.map(([x, y, w, h, star], i) => {
  const col = star ? C.light : (i % 5 === 0 ? C.light2 : C.light);
  const op = star ? 1 : (0.45 + ((i * 37) % 50) / 100).toFixed(2);
  const tw = !star && i % 23 === 0 ? ` class="tw" style="animation-delay: -${(i % 7) * 0.9}s"` : '';
  return `<rect${tw} x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${w}" height="${h}" fill="${col}" opacity="${op}"/>`;
}).join('');

export const skylineSVG = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Silhouette de Lyon vue de la Croix-Rousse : les tours To-Lyon, Crayon et Incity, le Rhône, la Presqu’île et l’Opéra, la Saône, le Vieux Lyon, la basilique de Fourvière et la tour métallique">
<defs><linearGradient id="sky-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0D14" stop-opacity="0"/><stop offset="1" stop-color="#0B0D14" stop-opacity=".55"/></linearGradient></defs>
${parts.join('')}
<g>${lights}</g>
<rect x="0" y="${GROUND - 36}" width="${W}" height="${H - GROUND + 36}" fill="url(#sky-fade)" pointer-events="none"/>
${rivers()}
</svg>`;
