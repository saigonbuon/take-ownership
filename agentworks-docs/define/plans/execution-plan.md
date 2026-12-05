# Execution Plan: Take Ownership web shop

Detail level: Lean. Addons: off. Units of work: 1 (`web-shop`).

## Change impact

| Area | Impact |
|---|---|
| User-facing | New store and admin |
| Structure | New FastAPI backend in `backend/`, new React app in `frontend/` |
| Data model | New SQLite tables: `products`, `orders`, `order_lines` |
| API | New JSON API under `/api`, photos under `/images` |
| Risk | Medium. Greenfield; the time limit is the main risk |

## Stages

```mermaid
flowchart TD
    WS[Workspace Scan] --> RA[Requirements Analysis] --> DP[Delivery Planning] --> IM[Implementation: web-shop] --> BV[Build and Verify]
```

Text form: Workspace Scan, Requirements Analysis, Delivery Planning, Implementation, Build and Verify.

| Stage | Decision | Reason |
|---|---|---|
| Workspace Scan | Done | Always runs |
| Codebase Analysis | Skip | Greenfield |
| Requirements Analysis | Done | Always runs |
| User Stories | Skip | Requirements already give success criteria; time limit |
| Delivery Planning | This document | Always runs |
| Solution Design | Skip | One backend and one frontend; model and API are listed below |
| Work Breakdown | Skip | One unit |
| Functional Design | Skip | The two rules (shipping, stock) are fully stated in requirements |
| Non-Functional Requirements and Design | Skip | Stack fixed in `docs/TECH_STACK.md` |
| Infrastructure Design | Skip | Runs locally, no deployment |
| Implementation | Execute | Always runs |
| Build and Verify | Execute | Always runs |
| Operate | Skip | Placeholder |

## Design notes

- Tables: `products(id, name, category, grade, battery, price, stock, description, image)`, `orders(id, code, name, phone, email, address, subtotal, shipping, total, status, created_at)`, `order_lines(id, order_id, product_id, product_name, quantity, unit_price)`.
- API: `GET /api/products`, `GET /api/products/{id}`, `POST /api/products`, `PUT /api/products/{id}`, `GET /api/images`, `POST /api/quote` (subtotal, shipping, total for a cart), `POST /api/orders`, `GET /api/orders`, `GET /api/orders/{code}`.
- Shipping and stock rules live in `backend/app/rules.py`.
- Frontend: React Router pages, plain `fetch`, cart held in React context.

## Implementation steps (unit `web-shop`)

- [x] 1. Skeleton with `npm install`, `npm run dev`, `npm run seed`, `npm test`; database, seed, products API; home page with search and filters. Commit `Build: skeleton and home`
- [x] 2. Product page and cart, with shipping rule and pytest. Commit `Build: product and cart`
- [x] 3. Checkout and confirmation, with stock rule and pytest. Commit `Build: checkout`
- [x] 4. Admin products and admin orders. Commit `Build: admin`
- [x] 5. Vitest and one Playwright e2e placing an order (channel `chrome`, own database, starts the app)
- [ ] 6. Run `npm test`, fix, check the 8 success criteria. Commit `Test: <fixes>`
- [ ] 7. `SUBMISSION.md`. Commit `Deploy: submission`

If time runs short, success criteria 1, 3, 4 and 5 come first. Extras start only after everything required passes.

## Change after the required part passed: extras

The first request left extras out of scope. The task delegated by the owner's bot allows extras once everything required passes. With `npm test` passing on the required part and time left, these were added: sorting, cart kept across refresh, phone and email checks, product delete with confirmation, order status change with restock on cancel, order lookup by phone, admin overview. This supersedes decisions D-5, D-9 and the "Out of scope" list in `requirements.md`.
