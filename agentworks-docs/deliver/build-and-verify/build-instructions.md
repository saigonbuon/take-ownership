# Build Instructions

## Prerequisites
- Node.js 22.12 or later with npm
- uv (it provides Python 3.12)
- Google Chrome, used by the end-to-end test
- Internet access for the first install only

## Steps
1. `npm install` installs the root and `frontend/` packages; `postinstall` runs `uv sync`.
2. `npm run dev` starts the API on http://127.0.0.1:8000 and the web app on http://localhost:5173.
3. `npm run seed` resets the database file `shop.db` to the sample data and deletes every order.
4. `npm run typecheck -w frontend` checks the TypeScript types.

There is no separate production build: the shop runs locally with `npm run dev`.

## Environment variables (optional)
- `SHOP_DB`: path of the SQLite file (default `shop.db`)
- `API_PORT`, `WEB_PORT`: ports used by Vite (defaults 8000 and 5173)

## Troubleshooting
- "Port is already in use": another copy of the app is running; stop it first.
