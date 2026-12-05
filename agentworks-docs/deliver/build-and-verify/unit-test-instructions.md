# Unit Test Instructions

- Frontend (Vitest): `npm run test -w frontend`. Covers money format, search and filters, sorting, cart quantities, stored cart, form checks.
- Backend (pytest): `uv run pytest`. Covers shipping, stock, orders, products, seeding, restart persistence and the extras. Each test uses a temporary database.

Expected: all tests pass.
