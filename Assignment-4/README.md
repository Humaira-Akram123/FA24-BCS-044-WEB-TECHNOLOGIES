# Assignment 4 — Backend and API

Same reference site as Assignment 3: **Aven Perfumes**.

## Run it

Needs MongoDB running locally (or a `MONGODB_URI` for Atlas) — see `server/README.md`.

```bash
cd server
npm install
npm start
```

Open <http://localhost:3000>. The Express server serves both the API (`/api/...`) and the frontend (`frontend/`), so use that address rather than Live Server.

## What changed from Assignment 3

- `products.json` is gone. Products come from `GET /api/products`.
- Product page (`product.html?id=2`) loads one product from `GET /api/products/:id`.
- Checkout sends the cart to `POST /api/orders`; the server validates it and calculates the total.

## API

| Method | Route | Success | Errors |
|---|---|---|---|
| GET | `/api/products` | 200 list | |
| GET | `/api/products/:id` | 200 product | 400 bad id, 404 not found |
| POST | `/api/orders` | 201 order | 400 validation, 404 unknown product |

See `server/README.md` for the backend structure.

## Files

```
server/     Express backend (routes, middleware, MongoDB store)
frontend/   index.html, product.html, cart.html, styles.css, js/, images/
```
