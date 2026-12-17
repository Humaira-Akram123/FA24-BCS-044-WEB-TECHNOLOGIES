// cart.html — list cart items, change quantity, remove, running total.

let products = [];

const cartBody = document.getElementById("cart-body");
const cartTable = document.getElementById("cart-table");
const emptyMsg = document.getElementById("cart-empty");
const summary = document.getElementById("cart-summary");
const checkoutSection = document.getElementById("checkout-section");

// Join cart entries ({id, qty}) with product data from GET /api/products.
const cartLines = () =>
  cart
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((line) => line.product);

function lineHTML({ product, qty }) {
  return `
    <tr>
      <td>
        <div class="d-flex align-items-center gap-3">
          <img class="cart-thumb" src="${product.image}" alt="${product.name}">
          <span class="product-name m-0">${product.name}</span>
        </div>
      </td>
      <td class="text-nowrap">${formatPKR(product.price)}</td>
      <td>
        <div class="qty">
          <button type="button" data-action="dec" data-id="${product.id}" aria-label="Decrease quantity" ${qty <= 1 ? "disabled" : ""}>−</button>
          <span>${qty}</span>
          <button type="button" data-action="inc" data-id="${product.id}" aria-label="Increase quantity">+</button>
        </div>
      </td>
      <td class="text-nowrap">${formatPKR(product.price * qty)}</td>
      <td><button type="button" class="btn-remove" data-action="remove" data-id="${product.id}" aria-label="Remove ${product.name}"><i class="bi bi-trash"></i></button></td>
    </tr>`;
}

function render() {
  const lines = cartLines();
  const isEmpty = lines.length === 0;

  cartTable.hidden = isEmpty;
  summary.hidden = isEmpty;
  checkoutSection.hidden = isEmpty;
  emptyMsg.hidden = !isEmpty;
  if (isEmpty) return;

  cartBody.innerHTML = lines.map(lineHTML).join("");

  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  document.getElementById("summary-items").textContent = itemCount;
  document.getElementById("summary-total").textContent = formatPKR(total);
}

cartBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action } = btn.dataset;
  const id = Number(btn.dataset.id);
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  if (action === "inc") setQty(id, item.qty + 1);
  if (action === "dec") setQty(id, item.qty - 1);
  if (action === "remove") removeFromCart(id);
  render();
});

async function init() {
  try {
    const { ok, status, data } = await api("/api/products");
    if (!ok) throw new Error(`HTTP ${status}`);
    products = data;
    render();
  } catch (err) {
    cartTable.hidden = true;
    summary.hidden = true;
    checkoutSection.hidden = true;
    emptyMsg.hidden = false;
    emptyMsg.textContent = `Could not load products (${err.message}). Is the server running?`;
  }
}

init();
