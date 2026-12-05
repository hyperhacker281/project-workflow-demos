# municipal-frontend

MayorDesk UI for Team Ypsilon — office mail (Act 106) and social media attack desk.

Part of [`SMOCRHackaton/ypsilon`](https://github.com/SMOCRHackaton/ypsilon). Develop on the `frontend` branch; pull `main` often and merge into `main` via pull request. Branch flow is in [`../CONTRIBUTING.md`](../CONTRIBUTING.md).

## Stack

React · TypeScript · Vite · Axios

## Setup

```bash
cd municipal-frontend
cp .env.example .env
npm install
npm run dev
```

App: `http://localhost:5173`  
API (backend): `http://localhost:8000/api/v1`

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
# true = the Facebook part runs on the social-media backend (feature/social-media); mail stays on sample letters
VITE_SOCIAL_API=false
```

## Design

MayorDesk (wireframe v2.0 layout, decluttered): sidebar Dnes · Hotovo · Fakta · Nastavení, one list with
Vše / Pošta / Facebook, the piles Tento týden and Může počkat folded away, one decision per card.
Code: `src/v2/` (`V2App.tsx` screens, `model.ts` rules, `live.ts` backend mapping, `data.ts` sample data, `v2.css`).
Backend calls: `src/services/socialLive.ts` (one function per `/social-media` endpoint).

The earlier "Dopis a doručenka" design was removed; its rules are kept in `DESIGN-v1-dopis-a-dorucenka.md`.

## Language

Czech (default) and English, switched in Nastavení; the choice is remembered in the browser and sent to the backend as `Accept-Language`.

## Tracking backend changes

```bash
npm run backend:changes
```

Shows backend commits on the other branches since your last check and which `API_STRUCTURE.md` endpoints exist on `backend`. See `FRONTEND_STRUCTURE.md` section 5a.

## Branch ownership

| Branch | Focus | Owner |
|---|---|---|
| `frontend` | UI development | Chinmoy |
| `main` | Integrated app after PR review | Aadish |

Never force-push to `main`.
