# Build and Verify Summary

## Results on 2026-12-05
- Fresh clone: `npm install` and `npm test` succeeded.
- `npm test`: 16 Vitest, 21 pytest, 2 Playwright, all passed.
- Type check: clean.

## Success criteria
Checked by measurement against a separate app instance with its own database, driven in Chrome. No screenshot was inspected.

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Install, run, 10 devices | Met | Fresh clone install; 10 cards, 10 photos loaded, price, grade and battery text as seeded |
| 2 | Search and filters | Met | "PRO" gave iPhone 13 Pro and AirPods Pro; Phone gave 3; Phone with grade B gave Pixel 6 |
| 3 | Buy end to end | Met | Playwright test: quantity change, order code, stock 30 to 28, order in admin |
| 4 | Shipping and stock rules | Met | pytest at 499.999 and 500.000; 4 of 3 in stock refused; sold out refused |
| 5 | Admin add and edit | Met | Playwright test: added and edited product shown in the store |
| 6 | Persistence and seed | Met | Order and stock kept after an API restart; `npm run seed` removed the order and restored stock |
| 7 | Tests and console | Met | `npm test` passed; no console errors or warnings across the store, cart, checkout and admin pages |
| 8 | Brand | Met by measurement, needs a human look | Three fonts loaded, page background `#F0F4F5`, brand colors in `styles.css`, no horizontal overflow at the default desktop width |

## Not checked
- Look and layout by eye.
- Mac and Linux.

## Final run
`npm test` on the code of commit `60d2d0b`, at 11:11 +07: 16 Vitest, 21 pytest and 2 Playwright tests passed.
