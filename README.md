# Vel’Gone

Les Vélo’v de Lyon, minute par minute : une vraie journée de trajets rejouée
sur la carte, les histoires de la ville, le palmarès des records et une fiche
pour chaque station.

Le site est **statique** (HTML, CSS, JavaScript) et lit des fichiers JSON
produits chaque nuit à partir de la position de chaque Vélo’v, relevée toutes
les minutes. La collecte et la base de données ne sont pas publiques.

## Lancer le site en local

Node.js 20 ou plus.

```bash
npm install
python3 tools/make_sample_data.py   # données d'exemple dans public/data/
npm run dev                         # http://localhost:5173
```

## Organisation

```
index.html, station.html     les deux pages
site.config.json             nom du site, slogan, description
src/styles.css               la DA
src/home/                    accueil (carte animée, histoires, palmarès)
src/station/                 page « Ma station »
src/lib/                     fond de carte, silhouette de Lyon, pictogrammes…
public/data/                 les données (non versionnées)
tools/make_sample_data.py    données d'exemple
```

Outils : Vite, MapLibre GL (fond OpenFreeMap / OpenStreetMap), deck.gl,
Tabler Icons, polices Fraunces et Inter.

## Publication

Le site est construit sur le serveur avec les données du jour, puis poussé
sur la branche `gh-pages` (réglage GitHub : *Settings → Pages → Deploy from a
branch → gh-pages / root*).

## Données (public/data)

| Fichier | Contenu |
|---|---|
| `summary.json` | période, totaux, chiffres clés |
| `hourly.json` | trajets par heure, semaine et week-end |
| `stories.json` | collines, flux matin/soir, nuits, électrique/mécanique |
| `records.json` | les records |
| `stations.json` | stations : numéro, nom, position, capacité |
| `station_stats.json` | par station : départs, arrivées, rang, profil horaire, destinations, remplissage |
| `day.json` | tous les trajets d'une journée |
| `routes.json` | facultatif : itinéraire vélo de chaque couple de stations |

Projet indépendant, non affilié à Vélo’v, JCDecaux ni à la Métropole de Lyon.
