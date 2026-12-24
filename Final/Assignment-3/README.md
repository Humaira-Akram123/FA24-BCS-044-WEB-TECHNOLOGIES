# Assignment 3 — Making It Interactive

Same reference site as Assignment 2: **Aven Perfumes** (avenperfumes.com).

## Run it

`fetch()` does not work on `file://` URLs, so serve the folder locally:

- VS Code: right-click `index.html` → **Open with Live Server**, or
- Terminal: `python -m http.server 8000` inside this folder, then open <http://localhost:8000>

## What's implemented

- **Product data:** `products.json` is loaded with `fetch` on page load and the product grid on `index.html` is rendered from it (`js/shop.js`).
- **Add to Cart:** updates the item-count badge on the header bag icon and adds the product to the cart array (`js/cart.js`). The cart is also mirrored to `localStorage` so it persists when moving to `cart.html`.
- **Cart page (`cart.html`):** lists items, `+` / `−` quantity, remove, and a running total, all rendered with `map` / `filter` / `reduce` (`js/cart-page.js`).
- **Checkout form:** name, email, phone, address validated with regular expressions in real time; invalid input shows an error and blocks submission (`js/checkout.js`).

## Files

```
index.html  cart.html  styles.css  products.json
js/cart.js        shared cart state + header count
js/shop.js        fetch products.json, render grid, Add to Cart
js/cart-page.js   cart rendering, quantity, remove, total
js/checkout.js    form validation
```
