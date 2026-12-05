# Integration and End-to-End Test Instructions

- API with database: the pytest tests call the FastAPI app through its test client (`backend/tests/`).
- Whole app: `npx playwright test` runs `e2e/order.spec.ts` in the installed Google Chrome. It seeds `e2e/e2e.db` and starts its own API (port 8100) and web app (port 5174), so a running `npm run dev` is not touched.
- Scenarios: a customer places an order and stock goes down; the owner adds and edits a product, sees the order, cancels it and deletes the product.

`npm test` runs Vitest, pytest and Playwright and fails if any of them fails.
