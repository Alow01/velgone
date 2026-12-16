import { esc } from './format.js';

// Lien vers la fiche d'une station (station.html#numéro)
export const stHref = (n) => `station.html#${n}`;
export const stLink = (n, name) => (n == null ? esc(name) : `<a class="st-link" href="${stHref(n)}">${esc(name)}</a>`);

// Transforme en liens les noms de stations présents dans un texte.
// pairs : [[numéro, nom], ...] fournis par l'export.
export function linkify(text, pairs) {
  let html = esc(text);
  if (!pairs?.length) return html;
  // les noms les plus longs d'abord, pour ne pas couper « Part-Dieu / Deruelle » en « Part-Dieu »
  const sorted = [...pairs].sort((a, b) => b[1].length - a[1].length);
  const marks = [];
  for (const [n, name] of sorted) {
    const e = esc(name);
    if (!e || !html.includes(e)) continue;
    html = html.split(e).join(`\u0000${marks.length}\u0000`);
    marks.push(stLink(n, name));
  }
  return html.replace(/\u0000(\d+)\u0000/g, (_, i) => marks[Number(i)]);
}
