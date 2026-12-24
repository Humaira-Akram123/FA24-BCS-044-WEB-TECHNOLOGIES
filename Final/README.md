# Lab Final: Aven Perfumes (Express, EJS and MongoDB)

- **Name:** _write your full name here_
- **Roll number:** FA24-BCS-044
- **Baseline:** my Assignment 4, copied unchanged in the commit `final: baseline copy` (the instructor allowed Assignment 3 or 4 as the baseline). The layout and `styles.css` are the same Aven Perfumes design as Assignment 2.

## My personal numbers

| Symbol | Formula | Value | Used for |
|---|---|---|---|
| N | last two digits of the roll number | **44** | |
| P | (N mod 5) + 8 | **12** | products seeded by `npm run seed` |
| S | (N mod 4) + 4 | **4** | products per page on the home page |
| L | (N mod 6) + 2 | **4** | "Low stock" label when 0 < stock < 4 |

All three are calculated in `config.js` from N.

## How to run

1. Have MongoDB running (local `mongodb://127.0.0.1:27017`, or a MongoDB Atlas connection string).
2. Copy `.env.example` to `.env` and fill in the values:

   | Variable | Meaning |
   |---|---|
   | `MONGO_URI` | MongoDB connection string (required) |
   | `ADMIN_PASSWORD` | password for `/admin/login` (required for admin) |
   | `SESSION_SECRET` | secret that signs the session cookie |
   | `PORT` | optional, default 3000 |

3. Commands:

   ```bash
   npm install
   npm run seed     # empties the products collection and inserts 12 products
   npm start        # http://localhost:3000
   ```

Admin panel: http://localhost:3000/admin/login

## Routes

| Method | Route | What it does |
|---|---|---|
| GET | `/` | Home page: product grid with `q`, `category`, `sort`, `page` (4 per page) |
| GET | `/products/:id` | Product page (styled 404 for an invalid or unknown id) |
| GET | `/cart` | Shows the cart (kept in the session) |
| POST | `/cart/add` | Adds a product to the cart (quantity never above stock or 99) |
| POST | `/cart/update` | Sets a new quantity (0 removes the item) |
| POST | `/cart/remove` | Removes a product from the cart |
| GET | `/admin/login` | Admin login form |
| POST | `/admin/login` | Checks `ADMIN_PASSWORD`; sets `req.session.isAdmin`; 401 on failure |
| POST | `/admin/logout` | Destroys the session |
| GET | `/admin` | Redirects to `/admin/products` |
| GET | `/admin/products` | Table of all products with Edit and Delete |
| GET | `/admin/products/new` | Empty product form |
| POST | `/admin/products` | Creates a product (422 with errors, or flash "Product created" and redirect) |
| GET | `/admin/products/:id/edit` | Product form filled with the current values |
| POST | `/admin/products/:id` | Updates with `findByIdAndUpdate` and `runValidators: true` |
| POST | `/admin/products/:id/delete` | Deletes a product |
| any | everything else | Styled 404 page; errors show a generic 500 page |

Every `/admin` route except the login page goes through `requireAdmin`.

## Files I changed

New files:
- `app.js`, `config.js`, `seed.js`, `package.json`, `.env.example`, `.gitignore`
- `models/Product.js`
- `routes/shop.js`, `routes/admin.js`, `routes/cart.js` (extra: session cart, not part of the six tasks)
- `middleware/requireAdmin.js`
- `lib/connectDb.js`, `lib/listQuery.js`, `lib/notFound.js`
- `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/404.ejs`, `views/500.ejs`
- `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/partials/adminbar.ejs`
- `views/admin/login.ejs`, `views/admin/products.ejs`, `views/admin/form.ejs`
- `public/images/placeholder.svg`, `public/images/sultan_oud.png` (resized copy of `Sultan_OUD (1).png`)

Moved or edited:
- `frontend/` is now `public/` (`public/styles.css` has new rules added at the bottom; the original rules are unchanged)
- `server/middleware/logger.js` and `asyncHandler.js` are now `middleware/logger.js` and `middleware/asyncHandler.js`
- `frontend/index.html` is now `views/index.ejs`; `frontend/product.html` is now `views/product.ejs`; the header and footer moved into partials

Removed: the `server/` JSON API and in-memory store, and the browser-side cart, checkout and `js/` scripts. The cart is now rebuilt on the server (`routes/cart.js`, `views/cart.ejs`) and stored in the session; there is no checkout.

## AI tools used

Claude (Anthropic).
