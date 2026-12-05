# Requirements: Take Ownership web shop

Detail level: **Lean**. The source of truth is `docs/requirements.md`, `docs/TECH_STACK.md` and `docs/BRAND.md`. This document restates them as a checklist for the build and records the defaults taken where those files leave room.

## Intent check

| Item | Value |
|---|---|
| User request | Build the Take Ownership web shop (store and admin) from `docs/requirements.md`, with the fixed stack, the brand and the seed data. Required part only; extras out of scope. |
| Request type | New Project |
| Scope estimate | System-wide (new backend, new frontend, tests, npm scripts) |
| Complexity estimate | Moderate (CRUD plus two business rules: shipping and stock) |
| Time limit | 90 minutes for the whole build |

## Functional requirements

### Store

- **FR-1 Home page**: grid of products with photo, name, price (`190.000 ₫` format), grade badge and battery percentage as a number. Accessories show no battery.
- **FR-2 Search and filter**: search by name, case-insensitive; filter by category; filter by grade. Filters combine.
- **FR-3 Sold out**: a product with stock 0 shows "Sold out" and cannot be added to the cart.
- **FR-4 Product page**: photo, description, price, grade badge with its meaning (for example "A - Like new"), battery bar plus number, stock, quantity picker limited to 1..stock, Add to cart.
- **FR-5 Cart count**: the header always shows the total number of units in the cart.
- **FR-6 Cart page**: change quantity (1..stock), remove a line, see subtotal, shipping and total.
- **FR-7 Checkout**: fields name, phone, email, address, all required. An empty field shows an error next to it and no order is sent. No online payment.
- **FR-8 Confirmation**: after a successful order, a page shows the order code and the total.

### Admin

- **FR-9 Admin products**: table with name, category, grade, battery, price, stock. Add a product and edit a product, including grade and battery. Photo is optional, chosen from the images already in `seed/images/`.
- **FR-10 Admin orders**: table of orders, newest first, with order code, customer, total, status, created date.

### Records

- **FR-11 Product**: id, name, category (Laptop, Phone, Tablet, Accessory), grade (A, B, C, Parts), battery (integer 0..100, required for laptop, phone and tablet; empty for accessory), price (VND integer), stock (integer >= 0), description, image (optional path relative to `seed/`).
- **FR-12 Order**: order code, customer name, phone, email, address, lines (product id, product name, quantity, unit price), shipping fee, subtotal, total, status (New, Shipping, Completed, Cancelled), created date. A new order has status New.

### Business rules (backend, one place, tested with pytest)

- **BR-1 Shipping**: subtotal >= 500.000 ₫ gives free shipping, otherwise 30.000 ₫. Total = subtotal + shipping.
- **BR-2 Stock**: an order is refused when a product is sold out or a quantity exceeds stock. Placing an order lowers stock in the same transaction.
- **BR-3 Prices**: the backend reads prices from the database when it creates an order. The frontend never sends a total for saving.
- **BR-4 Validation**: the backend rejects a product with an invalid grade, category, battery out of range, battery missing for a device, negative price or negative stock.

### Seed data

- **SD-1** A new database loads the 10 products from `seed/seed-products.json` with their id, name, category, grade, battery, price, stock, description and image unchanged. No orders.
- **SD-2** `npm run seed` resets products to the seed file and deletes every order.
- **SD-3** The backend serves the photos in `seed/images/`. Photo credits from `seed/images/CREDITS.md` are linked from the footer.

## Non-functional requirements

- **NFR-1 Stack**: frontend Node 22, TypeScript, React, Vite in `frontend/`; backend Python 3.12, uv, FastAPI in `backend/`; one SQLite file through SQLAlchemy Core, no raw SQL.
- **NFR-2 Commands**: `npm install`, `npm run dev`, `npm run seed`, `npm test` work from the repo root on Windows, Mac and Linux.
- **NFR-3 Persistence**: data survives a browser refresh and a server restart.
- **NFR-4 Offline**: runs with no internet, except Google Fonts.
- **NFR-5 Tests**: Vitest for frontend units, pytest for shipping and stock, one Playwright Test e2e that places an order using installed Chrome (`channel: 'chrome'`) and starts the app itself. Tests use their own database file.
- **NFR-6 Quality**: no errors in the browser console.
- **NFR-7 Brand**: Instrument Sans for text, Instrument Serif for the tagline, JetBrains Mono for numbers and codes; page `#F0F4F5`, white rounded panels with no outline; Midnight `#073B4C` ink; Sea Green primary, Marigold, Coral, Cerulean, Raspberry as listed; no one-edge borders, no heavy gradients; plain short labels, no exclamation marks.
- **Not needed**: sign-in, online payment, discount codes, serial numbers, image upload, email, dark mode, phone layout, deployment.

## Decisions taken by default

These points are open in the source documents. Each has a default so the build can go ahead; overrule any of them at review.

| # | Point | Default |
|---|---|---|
| D-1 | Interface language | English labels. Product names and descriptions stay in Vietnamese as in the seed. |
| D-2 | Category display | Seed slugs kept in the database (`laptop`, `dien-thoai`, `may-tinh-bang`, `phu-kien`); shown as Laptop, Phone, Tablet, Accessory. |
| D-3 | Grade badge colors | A Sea Green, B Cerulean, C Marigold, Parts Raspberry; meanings Like new, Light wear, Visible wear, For parts. |
| D-4 | Order code | `TO-` plus 6 uppercase letters and digits, unique, for example `TO-7K2Q9A`. |
| D-5 | Cart storage | In memory in the frontend (surviving refresh is an extra, out of scope). |
| D-6 | Admin access | Admin pages at `/admin/products` and `/admin/orders`, linked from the header, no sign-in. |
| D-7 | New product id | Generated by the backend (next `dNN`). |
| D-8 | Ports | Backend 8000, frontend 5173 with a Vite proxy for `/api` and `/images`. Tests use other ports and a separate database file. |
| D-9 | Order status changes | Not in scope (extra). Orders are created as New and listed read-only. |

## Out of scope

Everything under "Extras, if there's time" in `docs/requirements.md`: sorting, persistent cart, phone and email format checks, product delete, order status change, order lookup, admin overview, a feature of our own.

## Summary

One web app with a FastAPI and SQLite backend and a React store plus admin. Ten seeded devices, cart and checkout without payment, admin add and edit of products, an orders list. Two rules carry the risk and get pytest tests: shipping (free from 500.000 ₫, else 30.000 ₫) and stock (no overselling, stock goes down on order). Four npm commands must keep working throughout.
