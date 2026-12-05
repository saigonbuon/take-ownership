# Take Ownership web shop: submission

## URL

http://localhost:5173 (after `npm install` and `npm run dev`)

- Store: `/`
- Order lookup: `/orders`
- Admin: `/admin` (overview), `/admin/products`, `/admin/orders`

## Team

- Nguyễn Văn A
- Nguyễn B

## What is built

Required: home page with search and filters, product page, cart, checkout and confirmation, admin products (add and edit), admin orders.

Extras:

1. Sort products by price or battery.
2. The cart survives a browser refresh.
3. Checkout refuses an invalid phone number or email.
4. Delete a product in admin, with confirmation.
5. Change an order's status in admin. Cancelling puts the items back in stock; a cancelled order stays cancelled.
6. Order lookup by phone number.
7. Admin overview: revenue, number of orders, devices running low.

## What isn't finished

- No extra feature of our own (the last item in the extras list).
- The look was checked by measurement (fonts, colors, no sideways scrolling), not reviewed by eye.
- Only run on Windows.

## Setup

- Needed: Node.js 22.12 or later, uv, and Google Chrome (for `npm test`).
- No other steps. The database `shop.db` is created with the sample devices on first run.
- Ports: 8000 (API) and 5173 (web). `npm test` uses 8100 and 5174.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs both sides |
| `npm run dev` | Starts the app |
| `npm run seed` | Resets to the sample data and deletes every order |
| `npm test` | Runs Vitest, pytest and the Playwright tests |
