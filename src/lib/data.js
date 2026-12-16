// Charge un fichier de public/data/ (une seule fois par page).
const cache = new Map();

export function load(name) {
  if (!cache.has(name)) {
    cache.set(name, fetch(import.meta.env.BASE_URL + 'data/' + name).then((r) => {
      if (!r.ok) throw new Error(`${name} : ${r.status}`);
      return r.json();
    }));
  }
  return cache.get(name);
}

// Comme load, mais renvoie null si le fichier n'existe pas (données facultatives).
export const tryLoad = (name) => load(name).catch(() => null);
