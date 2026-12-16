import '../styles.css';
import { load, tryLoad } from '../lib/data.js';
import { int, dec, signed, esc, clock, longDate, fullDate } from '../lib/format.js';
import { revealOnScroll, confluence, skyline } from '../lib/ui.js';
import { icon } from '../lib/icons.js';
import { stLink, linkify } from '../lib/links.js';
import { createHeroMap, parseRoutes } from './heroMap.js';

const $ = (id) => document.getElementById(id);
const DOW_SHORT = ['', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];

function phaseText(min) {
  const h = Math.floor(min / 60);
  if (h < 5) return 'Les noctambules rentrent des quais et des Pentes.';
  if (h < 7) return 'Les premiers vélos quittent les quartiers.';
  if (h < 10) return 'Heure de pointe : tout converge vers les campus et la Part-Dieu.';
  if (h < 16) return 'La ville roule à son rythme, de place en place.';
  if (h < 20) return 'Le grand retour : la Part-Dieu se vide, les Pentes se remplissent.';
  return 'La nuit tombe, la Presqu’île prend le relais.';
}

const MODE_HELP = {
  trips: 'Chaque point est un vélo en train de rouler.',
  flux: 'Les 20 trajets les plus fréquents de l’heure. Plus le trait est épais, plus il y a de vélos ; les points montrent le sens.',
  heat: 'Là où roulent le plus de vélos en ce moment.',
};

// ---------------------------------------------------------------- héros
function timelineSVG(profile) {
  const max = Math.max(...profile, 1);
  const pts = profile.map((v, i) => `${(i / 143 * 1000).toFixed(1)},${(40 - v / max * 36).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,40 ${pts} 1000,40" fill="#232838"/></svg>`;
}

async function initHero(stations, day, summary, routesJson) {
  $('hero-count').textContent = int(Math.round(summary.weekday_avg / 1000) * 1000);
  $('hero-eyebrow').textContent = `Le ${longDate(day.date)}, rejoué en 48 secondes`;
  // bandeau de la carte : date · heure · trajets partis / trajets de la journée
  const total = int(day.trips.dep.length);
  $('map-date').textContent = longDate(day.date);
  const mapClock = $('map-clock'), mapCount = $('map-count');
  const clockEl = $('clock'), counterEl = $('counter'), phaseEl = $('phase'), range = $('time');
  let lastMin = -1, scrubbing = false;
  const ctrl = await createHeroMap($('map-box'), {
    stations, day, routes: parseRoutes(routesJson),
    onStationClick: (n) => { location.href = `station.html#${n}`; },
    onTick(t, count) {
      const m = Math.floor(t);
      if (m === lastMin) return;
      lastMin = m;
      clockEl.textContent = clock(m);
      counterEl.textContent = int(count);
      mapClock.textContent = clock(m);
      mapCount.textContent = `${int(count)} / ${total} trajets`;
      phaseEl.textContent = phaseText(m);
      if (!scrubbing) range.value = m;
      range.style.setProperty('--p', (m / 1439 * 100).toFixed(2) + '%');
    },
  });
  if (!ctrl) return;
  $('timeline-profile').innerHTML = timelineSVG(ctrl.profile);
  if (ctrl.routedShare < 0.5) $('route-note').hidden = false;
  // diagnostic (console du navigateur) : part des trajets qui suivent les rues
  console.info(`Itinéraires : ${Math.round(ctrl.routedShare * 100)} % des trajets suivent les rues`
    + (routesJson ? ` (routes.json du ${routesJson.date}, journée du ${day.date})` : ' (pas de routes.json)'));

  const play = $('play');
  const syncPlay = () => {
    play.innerHTML = icon(ctrl.playing ? 'player-pause' : 'player-play', { size: 20 });
    play.setAttribute('aria-label', ctrl.playing ? 'Mettre la journée en pause' : 'Lancer la journée');
    play.setAttribute('aria-pressed', String(!ctrl.playing));
  };
  play.addEventListener('click', () => { ctrl.toggle(); syncPlay(); });
  // vitesse : x1 = la journée en 48 s
  $('speed').addEventListener('change', (e) => ctrl.setSpeed(Number(e.target.value)));
  range.addEventListener('input', () => { scrubbing = true; ctrl.setTime(Number(range.value)); });
  range.addEventListener('change', () => { scrubbing = false; });

  const buttons = [...document.querySelectorAll('[data-mode]')];
  const setMode = (m) => {
    ctrl.setMode(m);
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    $('mode-help').textContent = MODE_HELP[m];
    $('map-legend').hidden = m !== 'trips';
  };
  buttons.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  setMode('trips');
  syncPlay();
}

// ---------------------------------------------------------------- chiffres
function renderBand(s) {
  const stat = (ico, v, t, d) => `
      <div class="big-stat">
        <span class="ico-round">${icon(ico)}</span>
        <span class="v">${v}</span>
        <span class="t">${t}</span>
        <span class="d">${d}</span>
      </div>`;
  $('chiffres').innerHTML = `
  <div class="wrap">
    <p class="intro">Du ${fullDate(s.period.start)} au ${fullDate(s.period.end)}, à Lyon, il faut…</p>
    <div class="big-stats">
      ${stat('hourglass', `${dec(s.hours_for_one_year)}&nbsp;h`, 'pour pédaler une année entière',
        `Mis bout à bout, les trajets d’une seule journée font plus d’un an de vélo non-stop. Sur toute la période : ${int(s.years_total)} ans.`)}
      ${stat('world', `${dec(s.hours_for_earth_tour)}&nbsp;h`, 'pour faire le tour de la Terre',
        `Et encore, à vol d’oiseau : par les rues, c’est plus vite. Sur toute la période : ${int(s.earth_tours)} tours.`)}
      ${stat('stopwatch', `${dec(s.seconds_between_trips)}&nbsp;s`, 'entre deux départs',
        `Jour et nuit, un Vélo’v quitte sa borne toutes les ${dec(s.seconds_between_trips)} secondes. Sur toute la période : ${dec(s.trips / 1e6)} millions de trajets.`)}
    </div>
  </div>`;
}

// ---------------------------------------------------------------- histoires
const chapter = (roman, ico, places) => `<div class="chapter"><span class="chapter-ico">${icon(ico)}</span><span class="roman">${roman}</span><span class="places">${places}</span></div>`;

function barRows(rows, color, dim) {
  return rows.map((r) => `
    <div class="bar-row">
      <span class="name" style="color: ${r.hill ? 'var(--text)' : 'var(--muted)'}">${stLink(r.n, r.name)}</span>
      <div class="track"><div class="fill" style="width: ${Math.max(0, (r.pct - 50) * 2).toFixed(1)}%; background: ${r.hill ? color : dim}"></div></div>
      <span class="val">${dec(r.pct)}</span>
    </div>`).join('');
}

function flowRows(fill, empty) {
  const max = Math.max(...fill.map((r) => Math.abs(r.v)), ...empty.map((r) => Math.abs(r.v)));
  const row = (r) => {
    const neg = r.v < 0;
    return `<div class="flow-row">
      <span class="name">${stLink(r.n, r.name)}</span>
      <div class="track"><div class="fill" style="width: ${Math.round(Math.abs(r.v) / max * 100)}%; background: ${neg ? 'var(--azur)' : 'var(--gold)'}"></div></div>
      <span class="val" style="color: ${neg ? 'var(--azur-text)' : 'var(--gold)'}">${signed(r.v)}</span></div>`;
  };
  return `<div class="flow-sub">${icon('arrow-down-left')} se remplissent</div>${fill.map(row).join('')}
          <div class="flow-sub">${icon('arrow-up-right')} se vident</div>${empty.map(row).join('')}`;
}

// pics de la semaine : matin, midi (s'il y en a un vrai), soir
function peaks(a) {
  const best = (h0, h1) => { let b = h0; for (let i = h0; i <= h1; i++) if (a[i] > a[b]) b = i; return b; };
  const m = best(6, 10), e = best(15, 20), n = best(11, 14);
  const noon = a[n] > a[n - 1] && a[n] > a[n + 1] && a[n] > 1.05 * Math.min(...a.slice(m, n)) ? n : null;
  return { m, n: noon, e };
}

function heartSVG(h) {
  const max = Math.max(...h.weekday, ...h.weekend) * 1.12;
  const X = (i) => (i * 960 / 23).toFixed(1), Y = (v) => (300 - v / max * 270).toFixed(1);
  const path = (a) => a.map((v, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(v)).join(' ');
  const p = peaks(h.weekday);
  const mark = (i, label) => `<circle cx="${X(i)}" cy="${Y(h.weekday[i])}" r="5" fill="#FFB81C"/>
    <text x="${X(i)}" y="${Number(Y(h.weekday[i])) - 14}" text-anchor="middle" fill="#EDE6D6" font-size="15" font-family="Fraunces Variable, serif" font-style="italic">${label}</text>
    <text x="${X(i)}" y="${Number(Y(h.weekday[i])) - 32}" text-anchor="middle" fill="#8C8575" font-size="12">${i} h · ${int(h.weekday[i])}</text>`;
  const night = (x0, x1) => `<rect x="${x0}" y="0" width="${x1 - x0}" height="300" fill="#121726"/>
    <text x="${(Number(x0) + Number(x1)) / 2}" y="22" text-anchor="middle" fill="#8C8575" font-size="13" letter-spacing="1.5">NUIT</text>`;
  return `<svg class="curve" viewBox="0 0 960 330" role="img" aria-label="Trajets par heure, en semaine et le week-end">
    ${night(0, X(6))}${night(X(22), 960)}
    <line x1="0" y1="300" x2="960" y2="300" stroke="#232838"/>
    <path class="line" d="${path(h.weekend)}" fill="none" stroke="#6E8FB8" stroke-width="2.5" stroke-linejoin="round"/>
    <path class="line" d="${path(h.weekday)}" fill="none" stroke="#FFB81C" stroke-width="4" stroke-linejoin="round"/>
    ${mark(p.m, 'le matin')}${p.n != null ? mark(p.n, 'à midi') : ''}${mark(p.e, 'le soir')}
    ${[0, 6, 12, 18, 23].map((i) => `<text x="${Math.min(Number(X(i)), 925)}" y="324" fill="#8C8575" font-size="14">${i} h</text>`).join('')}
  </svg>`;
}

function renderStories(st, hourly) {
  const h = st.hills, d = st.duel;
  const E = d.ELECTRICAL, M = d.MECHANICAL;
  const ratio = E.per_bike_day / M.per_bike_day;
  const pk = peaks(hourly.weekday);
  const beats = pk.n != null ? 'trois fois' : 'deux fois';
  const nightsOrder = [2, 3, 4, 5, 6, 7, 1].map((dow) => st.nights.find((n) => n.dow === dow)).filter(Boolean);
  const nMax = Math.max(...nightsOrder.map((n) => n.v));
  // dow = jour du matin (norme ISO, 1 = lundi) : la nuit du vendredi au samedi a dow = 6
  const nightOf = (dow) => st.nights.find((n) => n.dow === dow)?.v || 0;
  const fri = nightOf(6), sat = nightOf(7), thu = nightOf(5);
  const week = [2, 3, 4].map(nightOf).filter((v) => v > 0);
  const weekAvg = week.length ? week.reduce((a, b) => a + b, 0) / week.length : 1;
  const cap = st.night_capital;
  const capLink = stLink(cap.station, cap.name);

  $('histoires').innerHTML = `
  ${confluence({ icon: 'mountain', merge: 640, color: 'var(--green)' })}
  <section class="story" aria-labelledby="h1-collines"><div class="wrap">
    <div class="story-text">
      ${chapter('I.', 'mountain', 'Croix-Rousse · Fourvière · Caluire')}
      <h2 class="h-section" id="h1-collines">Les collines sont <em>électriques</em></h2>
      <p class="lede">Pour monter sur les collines, ${dec(h.climb_pct)}&nbsp;% des Lyonnais prennent un électrique. Classe les stations selon la part d’électrique, et le relief de Lyon se dessine tout seul.</p>
    </div>
    <div class="story-vis bars" data-reveal>
      <div class="bars-head"><span>Station</span><span>Part d’électrique (de 50 à 100 %)</span><span style="text-align: right">%</span></div>
      ${barRows(h.top.map((r) => ({ ...r, hill: true })), 'var(--green)', '')}
      <div class="bars-gap">…</div>
      ${barRows(h.bottom.map((r) => ({ ...r, hill: false })), '', '#1F5A3A')}
    </div>
  </div></section>

  ${confluence({ icon: 'sunrise', merge: 760, flip: true })}
  <section class="story stack" aria-labelledby="h2-flux"><div class="wrap">
    <div class="story-text" style="max-width: 780px">
      ${chapter('II.', 'sunrise', 'La Doua · Gerland · Part-Dieu · Les Pentes')}
      <h2 class="h-section" id="h2-flux">Le matin, Lyon va <em>en cours</em>. Le soir, elle remonte <em>sur les Pentes</em>.</h2>
      <p class="lede">Solde moyen de vélos par station, un jour de semaine. Le matin, les campus se remplissent. Le soir, la Part-Dieu se vide et les gones remontent vers le 1<sup>er</sup>.</p>
    </div>
    <div class="twin" data-reveal>
      <div class="card"><div class="head"><span class="serif">${icon('sunrise')} 7 h – 10 h</span><span class="note">vélos gagnés ou perdus par matin</span></div>${flowRows(st.morning.fill, st.morning.empty)}</div>
      <div class="card"><div class="head"><span class="serif">${icon('sunset')} 17 h – 20 h</span><span class="note">vélos gagnés ou perdus par soir</span></div>${flowRows(st.evening.fill, st.evening.empty)}</div>
    </div>
  </div></section>

  ${confluence({ icon: 'heartbeat', merge: 580 })}
  <section class="story" aria-labelledby="h3-coeur"><div class="wrap">
    <div class="story-text">
      ${chapter('III.', 'heartbeat', 'Toute la Métropole')}
      <h2 class="h-section" id="h3-coeur">Un cœur qui bat <em>${beats}</em> par jour</h2>
      <p class="lede">En semaine, Lyon s’emballe ${pk.n != null ? 'trois fois : pour aller au travail, à la pause de midi, puis' : 'deux fois : pour aller au travail, puis'} au retour du soir, quand ${int(hourly.weekday[pk.e])} trajets partent en une heure. Le week-end, pas de pointe : la ville se lève tard et roule tout l’après-midi.</p>
    </div>
    <div class="story-vis" data-reveal>
      ${heartSVG(hourly)}
      <div class="legend" style="padding-top: 10px">
        <span><i class="swatch" style="background: var(--gold); height: 4px"></i>Semaine (trajets par heure)</span>
        <span><i class="swatch" style="background: #6E8FB8"></i>Week-end</span>
      </div>
    </div>
  </div></section>

  ${confluence({ icon: 'moon', merge: 820, flip: true, color: 'var(--gold-soft)' })}
  <section class="story reverse" aria-labelledby="h4-nuit"><div class="wrap">
    <div class="story-vis nights" data-reveal>
      <div class="cols">${nightsOrder.map((n) => `
        <div class="col"><span class="v">${int(n.v)}</span><div class="b${n.dow === 6 || n.dow === 7 ? ' we' : ''}" style="height: ${Math.max(2, Math.round(n.v / nMax * 210))}px"></div></div>`).join('')}</div>
      <div class="labels">${nightsOrder.map((n) => `<span>${DOW_SHORT[n.dow === 1 ? 7 : n.dow - 1]}<br>soir</span>`).join('')}</div>
      <p class="note">Nombre moyen de trajets partis entre minuit et 5 h, selon le soir de la semaine. En doré : le week-end.</p>
    </div>
    <div class="story-text">
      ${chapter('IV.', 'moon', 'Presqu’île · ' + esc(cap.name))}
      <h2 class="h-section" id="h4-nuit">Lyon ne dort <em>jamais vraiment</em></h2>
      <p class="lede">Entre minuit et 5 h, il y a toujours des Vélo’v qui roulent : environ ${int(weekAvg)} trajets une nuit de semaine.
        Le vendredi soir, on passe à ${int(fri)}, et le samedi soir à ${int(sat)} : ${dec(Math.max(fri, sat) / weekAvg)} fois plus.${thu > 1.15 * weekAvg ? ` Le jeudi soir, les étudiants ouvrent le bal (${int(thu)}).` : ''}</p>
      <p class="lede">La station d’où partent le plus de noctambules : ${capLink}.</p>
      ${st.nights_note ? `<p class="note">${esc(st.nights_note)}</p>` : ''}
    </div>
  </div></section>

  ${confluence({ icon: 'bolt', merge: 700, color: 'var(--green)' })}
  <section class="story" aria-labelledby="h5-duel"><div class="wrap">
    <div class="story-text">
      ${chapter('V.', 'bolt', 'Les ' + int(st.fleet_size) + ' vélos du parc')}
      <h2 class="h-section" id="h5-duel">L’électrique roule <em>${ratio >= 1.8 && ratio < 2.2 ? 'deux fois plus' : dec(ratio) + ' fois plus'}</em></h2>
      <p class="lede">${Math.round(E.fleet_pct)}&nbsp;% de la flotte, mais ${Math.round(E.trips_pct)}&nbsp;% des trajets. Un Vélo’v électrique repart en moyenne toutes les ${int(1440 / E.per_bike_day)} minutes, un mécanique toutes les ${int(1440 / M.per_bike_day)}.</p>
    </div>
    <div class="story-vis duel" data-reveal>
      ${[['ELECTRICAL', E, 'green', 'bolt', 'Électrique'], ['MECHANICAL', M, 'red', 'bike', 'Mécanique']].map(([, x, c, ico, label]) => `
      <div class="card duel-card ${c}">
        <span class="k ${c}">${icon(ico)} ${label}</span>
        <span class="v ${c}">${dec(x.per_bike_day)}</span>
        <span style="color: var(--text-2)">trajets par vélo et par jour</span>
        <div class="split"><div class="track"><div class="fill" style="width: ${x.fleet_pct}%"></div></div><span>${Math.round(x.fleet_pct)} % de la flotte</span></div>
        <div class="split"><div class="track"><div class="fill" style="width: ${x.trips_pct}%"></div></div><span>${Math.round(x.trips_pct)} % des trajets</span></div>
      </div>`).join('')}
    </div>
  </div></section>`;
}

// ---------------------------------------------------------------- palmarès
const RECORD_ICONS = {
  'Journée record': 'calendar-event', 'Plus long trajet': 'route', 'Le vélo star': 'bike', 'La station reine': 'crown',
  'Capitale de la nuit': 'moon', 'Le duo inséparable': 'arrows-exchange', 'La plus longue location': 'hourglass', 'Le plus court favori': 'ruler-measure',
};
function renderRecords(rec, s) {
  const at = rec.simultaneous.at;
  $('palmares').innerHTML = `
  <div class="wrap">
    <div class="top">
      <div style="display: flex; flex-direction: column; gap: 12px">
        <p class="eyebrow">${icon('trophy')} Saison ${s.period.start.slice(0, 4)} · ${longDate(s.period.start, false)} – ${longDate(s.period.end, false)}</p>
        <h2 class="h-section" id="titre-palmares" style="font-size: clamp(48px, 6vw, 64px)">Le <em>palmarès</em></h2>
      </div>
      <p class="lede" style="max-width: 420px; font-size: 16px">Les records de la saison, mis à jour chaque nuit. Clique sur une station pour voir sa fiche.</p>
    </div>
    <div class="record-hero">
      <div style="display: flex; flex-direction: column; gap: 8px">
        <p class="eyebrow">${icon('flame')} Record absolu</p>
        <span class="v">${int(rec.simultaneous.n)}</span>
        <span class="serif it" style="font-size: 26px">vélos en circulation au même instant</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 6px; max-width: 380px">
        <span class="serif" style="font-size: 28px">${longDate(at).replace(/^./, (c) => c.toUpperCase())},<br>à <span style="white-space: nowrap">${clock(Number(at.slice(11, 13)) * 60 + Number(at.slice(14, 16)))}</span></span>
        ${rec.simultaneous.comment ? `<span style="color: var(--text-2)">${esc(rec.simultaneous.comment)}</span>` : ''}
      </div>
    </div>
    <div class="records">${rec.items.map((r) => `
      <div class="record">
        <span class="k">${icon(RECORD_ICONS[r.label] || 'sparkles')}${esc(r.label)}</span>
        <span class="v">${linkify(r.value, r.st)}</span>
        <span class="d">${linkify(r.detail, r.st)}</span>
      </div>`).join('')}
    </div>
  </div>`;
}

// ---------------------------------------------------------------- démarrage
async function main() {
  $('skyline').innerHTML = skyline();
  document.querySelector('.teaser-ico').innerHTML = icon('truck');
  // les itinéraires (gros fichier, facultatif) se chargent en parallèle, sans bloquer le reste de la page
  const routesP = tryLoad('routes.json');
  const [summary, hourly, stories, records, stations, day] = await Promise.all([
    load('summary.json'), load('hourly.json'), load('stories.json'), load('records.json'), load('stations.json'), load('day.json'),
  ]);
  renderBand(summary);
  renderStories(stories, hourly);
  renderRecords(records, summary);
  revealOnScroll();
  $('updated').innerHTML = (summary.sample ? '<span class="sample-badge">Données d’exemple</span> ' : '')
    + `Données du ${fullDate(summary.period.start)} au ${fullDate(summary.period.end)} · mises à jour le ${longDate(summary.generated_at, false)}.`;
  routesP.then((routes) => initHero(stations, day, summary, routes)).catch((e) => console.error(e));
}

main().catch((e) => {
  console.error(e);
  document.getElementById('histoires').innerHTML = '<p class="wrap note" style="padding: 40px 24px">Les données n’ont pas pu être chargées.</p>';
});
