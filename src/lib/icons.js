// Pictogrammes : Tabler Icons (licence MIT, https://tabler.io/icons).
// Chaque icône est importée en texte et insérée telle quelle dans le HTML.
// Pour en ajouter une : l'importer ici puis l'ajouter à ICONS.
import bike from '@tabler/icons/outline/bike.svg?raw';
import bolt from '@tabler/icons/outline/bolt.svg?raw';
import moon from '@tabler/icons/outline/moon.svg?raw';
import trophy from '@tabler/icons/outline/trophy.svg?raw';
import clock from '@tabler/icons/outline/clock.svg?raw';
import map_pin from '@tabler/icons/outline/map-pin.svg?raw';
import mountain from '@tabler/icons/outline/mountain.svg?raw';
import sunrise from '@tabler/icons/outline/sunrise.svg?raw';
import sunset from '@tabler/icons/outline/sunset.svg?raw';
import truck from '@tabler/icons/outline/truck.svg?raw';
import building_skyscraper from '@tabler/icons/outline/building-skyscraper.svg?raw';
import route from '@tabler/icons/outline/route.svg?raw';
import search from '@tabler/icons/outline/search.svg?raw';
import heartbeat from '@tabler/icons/outline/heartbeat.svg?raw';
import calendar_event from '@tabler/icons/outline/calendar-event.svg?raw';
import ruler_measure from '@tabler/icons/outline/ruler-measure.svg?raw';
import crown from '@tabler/icons/outline/crown.svg?raw';
import link from '@tabler/icons/outline/link.svg?raw';
import world from '@tabler/icons/outline/world.svg?raw';
import hourglass from '@tabler/icons/outline/hourglass.svg?raw';
import arrow_up_right from '@tabler/icons/outline/arrow-up-right.svg?raw';
import arrow_down_left from '@tabler/icons/outline/arrow-down-left.svg?raw';
import map_2 from '@tabler/icons/outline/map-2.svg?raw';
import flame from '@tabler/icons/outline/flame.svg?raw';
import focus_centered from '@tabler/icons/outline/focus-centered.svg?raw';
import stopwatch from '@tabler/icons/outline/stopwatch.svg?raw';
import arrows_exchange from '@tabler/icons/outline/arrows-exchange.svg?raw';
import arrow_right from '@tabler/icons/outline/arrow-right.svg?raw';
import current_location from '@tabler/icons/outline/current-location.svg?raw';
import chart_bar from '@tabler/icons/outline/chart-bar.svg?raw';
import sparkles from '@tabler/icons/outline/sparkles.svg?raw';
import f_player_play from '@tabler/icons/filled/player-play.svg?raw';
import f_player_pause from '@tabler/icons/filled/player-pause.svg?raw';

const ICONS = {
  'bike': bike,
  'bolt': bolt,
  'moon': moon,
  'trophy': trophy,
  'clock': clock,
  'map-pin': map_pin,
  'mountain': mountain,
  'sunrise': sunrise,
  'sunset': sunset,
  'truck': truck,
  'building-skyscraper': building_skyscraper,
  'route': route,
  'search': search,
  'heartbeat': heartbeat,
  'calendar-event': calendar_event,
  'ruler-measure': ruler_measure,
  'crown': crown,
  'link': link,
  'world': world,
  'hourglass': hourglass,
  'arrow-up-right': arrow_up_right,
  'arrow-down-left': arrow_down_left,
  'map-2': map_2,
  'flame': flame,
  'focus-centered': focus_centered,
  'stopwatch': stopwatch,
  'arrows-exchange': arrows_exchange,
  'arrow-right': arrow_right,
  'current-location': current_location,
  'chart-bar': chart_bar,
  'sparkles': sparkles,
  'player-play': f_player_play,
  'player-pause': f_player_pause,
};

const cache = new Map();
function clean(svg) {
  return svg
    .replace(/\s(width|height|class)="[^"]*"/g, '')
    .replace(/<path stroke="none" d="M0 0h24v24H0z" fill="none"\s*\/>/, '')
    .replace(/\s+/g, ' ')
    .replace('<svg ', '<svg class="ico" aria-hidden="true" focusable="false" ');
}

/** icon('bike') -> '<svg class="ico" ...>' ; options : { cls, size } (taille en px, sinon 1em) */
export function icon(name, { cls = '', size } = {}) {
  let s = cache.get(name);
  if (!s) {
    if (!ICONS[name]) { console.warn('icône inconnue', name); return ''; }
    s = clean(ICONS[name]);
    cache.set(name, s);
  }
  if (cls) s = s.replace('class="ico"', `class="ico ${cls}"`);
  if (size) s = s.replace('<svg ', `<svg width="${size}" height="${size}" `);
  return s;
}
