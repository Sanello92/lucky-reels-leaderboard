# Lucky Reels — Leaderboard

Full-stack leaderboard for the [Lucky Reels](https://github.com/Sanello92/lucky-reels) browser game.
**React + TypeScript** client, **Node.js + Express + TypeScript** REST API, tests and CI/CD.
Demo / portfolio project.

- **Live app:** https://sanello92.github.io/lucky-reels-leaderboard/
- **API:** see `API_URL` in the repository variables (hosted on Render, free plan — the first request after a pause can take up to a minute)

## Features

- Top-10 table, form to submit a result, highlight of the just-saved entry
- `?score=123` in the URL pre-fills the form (the game can link here with the player's result)
- Validation on both sides: instant feedback in the form, strict checks in the API
- Loading, error and "server is waking up" states
- Accessible form (labels, `aria-invalid`, error messages linked to inputs), responsive layout

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/scores?limit=10` | Top scores (limit 1–50), highest first, earlier wins a tie |
| `POST` | `/api/scores` | Body `{ "name": "Ann", "score": 150 }` → `201` with the saved score, `400` with `errors` if invalid |

## Architecture

```
server/
  src/app.ts                    Express app factory (repository injected → easy to test)
  src/index.ts                  starts the server
  src/scores/ScoreRepository.ts storage interface + in-memory implementation (Repository pattern)
  src/scores/scores.router.ts   routes
  src/scores/validation.ts      pure validation
  tests/                        Vitest + Supertest API tests
client/
  src/api.ts                    typed fetch wrapper
  src/hooks/useScores.ts        custom hook: data, loading/error state, reload
  src/components/               Leaderboard table, ScoreForm
  src/validation.ts             form validation (pure, unit-tested)
```

Design decisions:

- **Dependency injection + Repository pattern:** routes depend on the `ScoreRepository` interface, so the in-memory store can be replaced with a database without changing the API, and tests get a fresh store each time.
- **Single responsibility:** validation, storage, routing and HTTP setup live in separate modules.
- Data is kept in memory on purpose (free hosting has no persistent disk); a few demo scores are added on start.

## Run locally

```bash
# API (http://localhost:3001)
cd server && npm install && npm run dev

# Client (http://localhost:5173), in another terminal
cd client && npm install && npm run dev
```

Tests: `npm test` in `server/` and in `client/`.

## Deployment

- **Client** → GitHub Pages via GitHub Actions (`.github/workflows/ci.yml`). The API address is taken from the repository variable `API_URL`.
- **API** → Render (`render.yaml`).

## Tech stack

React 18 · TypeScript · Vite · Node.js · Express · Vitest · Supertest · GitHub Actions · Render
