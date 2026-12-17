# Server notes

**Stack:** Node.js + Express.

## Run

1. Have MongoDB available, either:
   - **Local:** install MongoDB Community and start it (it listens on `mongodb://127.0.0.1:27017`), or
   - **Atlas (cloud):** create a free cluster and copy its connection string.
2. Install and start:

```bash
npm install
npm start        # http://localhost:3000
```

Environment variables (both optional):
- `MONGODB_URI` — connection string. Default: `mongodb://127.0.0.1:27017/aven`.
- `PORT` — default 3000.

Atlas example (PowerShell): `$env:MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/aven"; npm start`

## Database

**MongoDB**, accessed with Mongoose in `store.js` (the only file that touches the database). Collections:

- `products` — `id, name, price, oldPrice, image` (+ optional `description, notes, bestFor, tagline`). Seeded from `data/products.js` the first time the server starts with an empty collection.
- `orders` — `id, items[{productId, name, unitPrice, qty}], customer{name, email, phone, address}, total, createdAt`. Orders are now kept after a restart.
- `counters` — hands out the next order number.

If MongoDB is not reachable, the server prints a message and exits instead of starting.

## Structure

```
server.js                   app setup, middleware order, route mounting
store.js                    MongoDB connection, schemas, data access
validators.js               regex validation for orders
routes/products.js          GET /api/products, GET /api/products/:id
routes/orders.js            POST /api/orders
middleware/logger.js        custom middleware: logs method, URL, status, time
middleware/errorHandler.js  turns thrown errors into JSON responses
middleware/asyncHandler.js  sends errors from async routes to the error handler
```

## Security decisions

- Order totals are computed on the server from stored prices, ignoring any price the browser sends.
- The server re-validates everything the frontend validates.
