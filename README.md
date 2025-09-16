# 🚇 Dernier Métro — Paris

Mini-projet pédagogique avec **Express + Docker**.

## Endpoints

- `GET /health`
  - ✅ 200 `{ "status": "ok" }`

- `GET /next-metro?station=NAME`
  - ✅ 200 avec `{ station, line, headwayMin, nextArrival, isLast, tz }`
  - ❌ 400 si `station` manquant `{ "error": "missing station" }`
  - ⚠️ Hors horaires : `{ "service": "closed" }`

- Routes inconnues -> 404 `{ "error": "not found" }`

## Plage horaire simulée
- Service de 05:30 à 01:15
- Fréquence (headway) : 3 minutes
- Dernières rames (`isLast=true`) entre 00:45 et 01:15

## Démarrage

```bash
npm install
npm start
