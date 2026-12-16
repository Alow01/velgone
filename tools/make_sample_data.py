#!/usr/bin/env python3
"""
Données d'EXEMPLE pour développer le site sans la base.

- Les chiffres agrégés (chiffres clés, histoires, palmarès) sont les vrais,
  issus de l'export du 15 décembre 2026.
- Les stations et la journée de trajets sont SIMULÉES autour des vrais
  quartiers de Lyon (positions approximatives).

summary.json porte "sample": true : le site affiche alors un badge
« Données d'exemple ». Dès que pipeline/export_site_data.py tourne, ces
fichiers sont remplacés par les vrais.

Usage : python tools/make_sample_data.py
"""
import json
import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "data"
OUT.mkdir(parents=True, exist_ok=True)
random.seed(42)

# quartier : centre (lat, lon), dispersion (°), poids, rôle, colline, stations nommées
QUARTIERS = [
    ("Presqu'île", 45.7600, 4.8345, .0050, 1.5, "dest", 0, ["Bellecour / République", "Opéra", "Terreaux / Terme", "Cordeliers", "République / Poulaillerie", "République / Ferrandière", "Jacobins", "Hôtel de Ville", "Ampère / Bourse"]),
    ("Pentes", 45.7698, 4.8318, .0035, .9, "res", 0, ["Place Tolozan", "Place de la Paix", "Place Sathonay", "Carmélites", "Rouville"]),
    ("Croix-Rousse", 45.7775, 4.8305, .0055, 1.0, "res", 1, ["Place de la Croix-Rousse", "Croix-Rousse / Perfetti", "Mairie du 4e", "Place Adrien Godien", "Philippe de Lassalle / Pillement"]),
    ("Part-Dieu", 45.7607, 4.8585, .0045, 1.4, "dest", 0, ["Part-Dieu / Deruelle", "Part-Dieu / Cuirassiers", "Part-Dieu / Pompidou", "Lafayette / Inkermann", "Part-Dieu / Villette"]),
    ("Brotteaux", 45.7690, 4.8535, .0045, .9, "res", 0, ["Masséna", "Foch", "Charpennes", "Les Halles"]),
    ("Villeurbanne", 45.7670, 4.8820, .0090, 1.2, "res", 0, ["Salengro / Descartes", "Gratte-Ciel", "Mairie de Villeurbanne", "Totem", "Cusset", "Baratin"]),
    ("La Doua", 45.7825, 4.8745, .0045, .8, "dest", 0, ["INSA", "Doua / Avenue des Arts", "Einstein / 11 Novembre 1918", "Doua / Gaston Berger"]),
    ("Guillotière", 45.7520, 4.8440, .0055, 1.3, "res", 0, ["Mairie du 7e", "Bancel / Chevreul", "Universités Lyon III / Lyon II", "Marseille / Université", "Piscine du Rhône", "Guillotière / Nicolaï", "Saxe / Gambetta"]),
    ("Gerland", 45.7310, 4.8330, .0055, .8, "dest", 0, ["Gerland", "Jean Jaurès", "Raclet / Gerland", "Cité scolaire internationale", "Farge / Ayasse"]),
    ("Monplaisir", 45.7430, 4.8720, .0090, 1.0, "res", 0, ["Mairie du 8e", "Jean XXIII / Mermoz", "Place d'Arsonval", "Monplaisir-Lumière", "Francis de Pressensé"]),
    ("Confluence", 45.7425, 4.8175, .0035, .6, "dest", 0, ["Confluence / Docks", "Confluence Hôtel de Région", "Sainte-Blandine"]),
    ("Vieux Lyon", 45.7605, 4.8255, .0025, .5, "res", 1, ["Saint-Jean", "Fourvière", "Saint-Just"]),
    ("Vaise", 45.7745, 4.8050, .0045, .6, "res", 0, ["Gare de Vaise", "Vaise Docks", "Mairie du 9e"]),
]
PROFILE = [705, 393, 212, 172, 182, 318, 799, 3128, 4652, 2911, 2081, 2520, 3940, 3828, 2953, 3197, 4211, 5857, 5688, 4460, 3101, 2138, 1991, 1475]

# ---------------- stations
stations, qinfo = [], []
num = 1001
for qi, (q, lat, lon, sp, w, role, hill, names) in enumerate(QUARTIERS):
    n_st = max(len(names), round(w * 22))
    for k in range(n_st):
        name = names[k] if k < len(names) else f"{q} {k - len(names) + 1}"
        stations.append({"n": num, "name": name, "lat": round(lat + random.gauss(0, sp), 6),
                         "lon": round(lon + random.gauss(0, sp * 1.4), 6), "cap": random.choice([12, 15, 18, 20, 24, 30])})
        qinfo.append(qi)
        num += 1
# stations nommées dans les histoires et le palmarès, et quelques communes de
# la périphérie (pour que la carte couvre toute la métropole)
EXTRA = [("Neuville - Quai Pasteur", 45.8765, 4.8410), ("Caluire - Gare de Cuire", 45.7868, 4.8345),
         ("Saint-Romain / Berliet", 45.7335, 4.8890), ("Montée de l'Observance", 45.7622, 4.8148),
         ("Lugdunum - Radisson", 45.7595, 4.8195), ("Place Bir-Hakeim", 45.7560, 4.8530), ("Avenue Verguin", 45.7700, 4.8560),
         ("Salengro / Yvonne", 45.7700, 4.8770), ("Jaurès / Saint-Exupéry", 45.7385, 4.8395),
         ("Place de la Reconnaissance", 45.7600, 4.8790), ("Tolstoï / Florian", 45.7700, 4.8700),
         ("Jaurès / Thibaudière", 45.7525, 4.8430), ("Jean Jaurès / Guillotière", 45.7540, 4.8425),
         ("Oullins - Gare", 45.7140, 4.8080), ("Vénissieux - Mairie", 45.6975, 4.8860), ("Bron - Mairie", 45.7380, 4.9130),
         ("Tassin - Centre", 45.7610, 4.7800), ("Rillieux - Semailles", 45.8180, 4.8970), ("Vaulx-en-Velin - Centre", 45.7790, 4.9200),
         ("Saint-Fons - Mairie", 45.7080, 4.8530), ("Fontaines-sur-Saône - Mairie", 45.8350, 4.8460), ("Neuville - Place Ampère", 45.8745, 4.8395)]
for name, lat, lon in EXTRA:
    qi = min(range(len(QUARTIERS)), key=lambda i: (QUARTIERS[i][1] - lat) ** 2 + (QUARTIERS[i][2] - lon) ** 2)
    stations.append({"n": num, "name": name, "lat": lat, "lon": lon, "cap": random.choice([12, 15, 20])})
    qinfo.append(qi)
    num += 1

by_q = {}
for i, qi in enumerate(qinfo):
    by_q.setdefault(qi, []).append(i)


def pick_q(role=None):
    cands = [i for i, q in enumerate(QUARTIERS) if role is None or q[5] == role]
    tot = sum(QUARTIERS[i][4] for i in cands)
    r = random.random() * tot
    for i in cands:
        r -= QUARTIERS[i][4]
        if r <= 0:
            return i
    return cands[-1]


def dist_km(a, b):
    dlat = (a["lat"] - b["lat"]) * 111.2
    dlon = (a["lon"] - b["lon"]) * 111.2 * math.cos(math.radians(45.76))
    return math.hypot(dlat, dlon)


# ---------------- journée de trajets
trips = []
for h, n in enumerate(PROFILE):
    for _ in range(n):
        m = h * 60 + random.random() * 60
        am, pm = 7 <= h <= 9, 17 <= h <= 19
        if (am or pm) and random.random() < 0.6:
            qa, qb = (pick_q("res"), pick_q("dest")) if am else (pick_q("dest"), pick_q("res"))
        else:
            qa = pick_q()
            qb = qa if random.random() < 0.35 else pick_q()
        a = random.choice(by_q[qa])
        b = a if random.random() < 0.03 else random.choice(by_q[qb])
        hill = QUARTIERS[qa][6] or QUARTIERS[qb][6]
        e = 1 if random.random() < (0.97 if hill else 0.64) else 0
        d = dist_km(stations[a], stations[b])
        dur = d / (13 if e else 10.5) * 60 * 1.3 + 2 + random.expovariate(1 / 3)
        if a == b:
            dur = random.choice([1, 1, 2, 15, 25, 40])
        trips.append((int(m), max(1, round(dur)), stations[a]["n"], stations[b]["n"], e))
trips.sort()
day = {"date": "2026-12-09", "trips": {"dep": [t[0] for t in trips], "dur": [t[1] for t in trips],
                                       "from": [t[2] for t in trips], "to": [t[3] for t in trips], "e": [t[4] for t in trips]}}

# ---------------- fiches des stations (à partir de la journée simulée)
idx = {s["n"]: s for s in stations}
agg = {}
for m, dur, a, b, e in trips:
    A = agg.setdefault(a, {"dep": 0, "arr": 0, "e": 0, "durs": [], "h_dep": [0] * 24, "h_arr": [0] * 24, "dests": {}})
    B = agg.setdefault(b, {"dep": 0, "arr": 0, "e": 0, "durs": [], "h_dep": [0] * 24, "h_arr": [0] * 24, "dests": {}})
    A["dep"] += 1; A["e"] += e; A["durs"].append(dur); A["h_dep"][m // 60] += 1
    B["arr"] += 1; B["h_arr"][min(23, (m + dur) // 60)] += 1
    if a != b:
        A["dests"][b] = A["dests"].get(b, 0) + 1
ranked = sorted(agg, key=lambda n: agg[n]["dep"], reverse=True)
stats = {}
for r, n in enumerate(ranked, 1):
    A = agg[n]
    tot = sum(A["dests"].values()) or 1
    top = sorted(A["dests"].items(), key=lambda x: -x[1])[:5]
    durs = sorted(A["durs"]) or [0]
    stats[str(n)] = {"dep": A["dep"], "arr": A["arr"], "rank": r, "elec": round(100 * A["e"] / max(1, A["dep"]), 1),
                     "med_dur": durs[len(durs) // 2], "h_dep": A["h_dep"], "h_arr": A["h_arr"],
                     "dests": [[b, round(100 * c / tot, 1)] for b, c in top]}
    # remplissage simulé : stock de départ + solde cumulé arrivées - départs (régulation la nuit)
    cap = next(st["cap"] for st in stations if st["n"] == n)
    level, bikes = cap * random.uniform(0.3, 0.7), []
    for h in range(24):
        level = min(cap, max(0.0, level + A["h_arr"][h] - A["h_dep"][h]))
        if h == 4:
            level = cap * 0.5
        bikes.append(round(level, 1))
    stats[str(n)]["occ"] = {
        "bikes": bikes, "elec": [round(b * random.uniform(0.35, 0.6), 1) for b in bikes],
        "empty": [round(100 * max(0.0, 1 - b / 2), 1) if b < 2 else round(random.uniform(0, 4), 1) for b in bikes],
        "full": [round(100 * max(0.0, (b - cap + 2) / 2), 1) if b > cap - 2 else 0.0 for b in bikes],
    }
    stats[str(n)]["occ"]["empty_pct"] = round(sum(stats[str(n)]["occ"]["empty"]) / 24, 1)
    stats[str(n)]["occ"]["full_pct"] = round(sum(stats[str(n)]["occ"]["full"]) / 24, 1)

# ---------------- vrais agrégats (export du 15/12/2026)
summary = {"sample": True, "generated_at": "2026-12-15T18:00:00+00:00",
           "period": {"start": "2026-10-28", "end": "2026-12-14", "covered_days": 44.6},
           "trips": 2503235, "km": 4884452, "hours": 528841, "weekday_avg": 60912,
           "hours_for_one_year": 17.7, "hours_for_earth_tour": 8.8, "seconds_between_trips": 1.5,
           "years_total": 60.4, "earth_tours": 121.9}
hourly = {"weekday": PROFILE,
          "weekend": [1433, 1052, 682, 524, 410, 331, 371, 600, 1115, 1837, 2419, 2758, 3039, 2920, 3219, 3518, 3802, 3936, 3621, 3072, 2180, 1458, 1307, 1256]}
stories = {
    "hills": {"top": [{"name": "Montée de l'Observance", "pct": 98.8}, {"name": "Lugdunum - Radisson", "pct": 98.5},
                      {"name": "Croix-Rousse / Perfetti", "pct": 98.2}, {"name": "Place de la Croix-Rousse", "pct": 98.1},
                      {"name": "Mairie du 4e", "pct": 98.0}, {"name": "Caluire - Gare de Cuire", "pct": 97.8}],
              "bottom": [{"name": "Doua / Avenue des Arts", "pct": 52.3}, {"name": "Place Bir-Hakeim", "pct": 52.0},
                         {"name": "Avenue Verguin", "pct": 51.3}, {"name": "Salengro / Yvonne", "pct": 50.8}],
              "climb_pct": 97.9, "descend_pct": 95.2},
    "morning": {"fill": [{"name": "INSA", "v": 39.1}, {"name": "Cité scolaire internationale", "v": 38.6},
                         {"name": "Doua / Avenue des Arts", "v": 36.2}, {"name": "Universités Lyon III / Lyon II", "v": 34.7}, {"name": "Gerland", "v": 32.8}],
                "empty": [{"name": "Place Adrien Godien", "v": -21}, {"name": "Farge / Ayasse", "v": -21},
                          {"name": "Francis de Pressensé", "v": -19.4}, {"name": "Jaurès / Saint-Exupéry", "v": -17.8}, {"name": "Place de la Reconnaissance", "v": -17.5}]},
    "evening": {"fill": [{"name": "Place Tolozan", "v": 14.7}, {"name": "Place de la Paix", "v": 12.6}, {"name": "Place Sathonay", "v": 10.9},
                         {"name": "Opéra", "v": 10.2}, {"name": "Tolstoï / Florian", "v": 10.1}],
                "empty": [{"name": "Part-Dieu / Deruelle", "v": -23.5}, {"name": "Part-Dieu / Pompidou", "v": -20.9},
                          {"name": "Part-Dieu / Cuirassiers", "v": -19.7}, {"name": "Confluence / Docks", "v": -18.6}, {"name": "Gerland", "v": -17}]},
    "nights": [{"dow": 1, "v": 965}, {"dow": 2, "v": 1087}, {"dow": 3, "v": 2253}, {"dow": 4, "v": 1846},
               {"dow": 5, "v": 2271}, {"dow": 6, "v": 4157}, {"dow": 7, "v": 4045}],
    "nights_note": "Les veilles de jours fériés (11 novembre) gonflent certaines nuits de semaine.",
    "night_capital": {"name": "Place Tolozan", "n": 1438},
    "duel": {"ELECTRICAL": {"fleet_pct": 50.9, "trips_pct": 66.8, "per_bike_day": 17.3},
             "MECHANICAL": {"fleet_pct": 49.1, "trips_pct": 33.2, "per_bike_day": 8.9}},
    "fleet_size": 4314,
}
records = {"simultaneous": {"n": 1661, "at": "2026-11-21T16:43",
                            "comment": "Pas une heure de pointe : un samedi après-midi a battu tous les lundis matin."},
           "items": [
               {"label": "Journée record", "value": "72 361", "detail": "trajets le mardi 10 novembre"},
               {"label": "Plus long trajet", "value": "15,0 km", "detail": "Saint-Romain / Berliet → Neuville - Quai Pasteur, 67 min en électrique, à 00 h 44"},
               {"label": "Le vélo star", "value": "n° 51992", "detail": "1 051 trajets, 1 915 km et 190 heures de route"},
               {"label": "La station reine", "value": "614 / jour", "detail": "départs de Part-Dieu / Deruelle, devant Part-Dieu / Cuirassiers"},
               {"label": "Capitale de la nuit", "value": "Place Tolozan", "detail": "1 438 départs entre minuit et 5 h"},
               {"label": "Le duo inséparable", "value": "590 fois", "detail": "Salengro / Descartes → Charpennes, le trajet le plus fréquent"},
               {"label": "La plus longue location", "value": "34 h", "detail": "un seul vélo, gardé d'une traite"},
               {"label": "Le plus court favori", "value": "259 m", "detail": "Jaurès / Thibaudière → Jean Jaurès / Guillotière, fait 201 fois"},
           ]}

# numéros de station (pour les liens vers les fiches)
by_name = {st["name"]: st["n"] for st in stations}
for grp in (stories["hills"]["top"], stories["hills"]["bottom"], stories["morning"]["fill"], stories["morning"]["empty"],
            stories["evening"]["fill"], stories["evening"]["empty"]):
    for item in grp:
        item["n"] = by_name.get(item["name"])
stories["night_capital"]["station"] = by_name.get(stories["night_capital"]["name"])
for item in records["items"]:
    item["st"] = [[n, nm] for nm, n in by_name.items() if nm in item["value"] or nm in item["detail"]]

for name, obj in [("summary.json", summary), ("hourly.json", hourly), ("stories.json", stories), ("records.json", records),
                  ("stations.json", stations), ("station_stats.json", stats), ("day.json", day)]:
    (OUT / name).write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{name:20s} {(OUT / name).stat().st_size / 1024:8.1f} Ko")
print(f"{len(stations)} stations, {len(trips)} trajets simulés")
