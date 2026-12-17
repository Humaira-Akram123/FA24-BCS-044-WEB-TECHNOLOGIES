// product.html?id=2 — load one product from GET /api/products/:id and show its details.

const id = Number(new URLSearchParams(window.location.search).get("id"));
const view = document.getElementById("product-view");
const errorEl = document.getElementById("product-error");
let qty = 1;

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function descriptionHTML(p) {
  const parts = [];
  (p.description || []).forEach((t) => parts.push(`<p>${esc(t)}</p>`));
  if (p.notes && p.notes.top) {
    parts.push(`<p class="mb-3">
      <strong>Top Notes:</strong> ${esc(p.notes.top)}<br>
      <strong>Heart Notes:</strong> ${esc(p.notes.heart)}<br>
      <strong>Base Notes:</strong> ${esc(p.notes.base)}</p>`);
  }
  if (p.bestFor) parts.push(`<p><strong>Best for:</strong> ${esc(p.bestFor)}</p>`);
  if (p.tagline) parts.push(`<p><em>${esc(p.tagline)}</em></p>`);
  return parts.join("");
}

function render(p) {
  document.title = `${p.name} — Aven Perfumes`;
  const img = document.getElementById("p-img");
  img.src = p.image;
  img.alt = `${p.name} perfume`;
  document.getElementById("p-title").textContent = p.name;
  document.getElementById("p-price").textContent = formatPKR(p.price);
  if (p.oldPrice && p.oldPrice > p.price) {
    const old = document.getElementById("p-old");
    old.textContent = formatPKR(p.oldPrice);
    old.hidden = false;
    const save = document.getElementById("p-save");
    save.textContent = `Save ${formatPKR(p.oldPrice - p.price)}`;
    save.hidden = false;
  }
  document.getElementById("p-desc").innerHTML = descriptionHTML(p);
  view.hidden = false;
}

function addSelected() {
  for (let i = 0; i < qty; i++) addToCart(id);
}

document.getElementById("qty-dec").addEventListener("click", () => {
  qty = Math.max(1, qty - 1);
  document.getElementById("qty-val").textContent = qty;
});
document.getElementById("qty-inc").addEventListener("click", () => {
  qty = Math.min(99, qty + 1);
  document.getElementById("qty-val").textContent = qty;
});
document.getElementById("add-btn").addEventListener("click", (e) => {
  addSelected();
  const btn = e.currentTarget;
  btn.textContent = "Added ✓";
  setTimeout(() => (btn.textContent = "Add to cart"), 900);
});
document.getElementById("buy-btn").addEventListener("click", () => {
  addSelected();
  window.location.href = "cart.html";
});

async function init() {
  try {
    const { ok, status, data } = await api(`/api/products/${id}`);
    if (!ok) {
      errorEl.textContent = status === 404 || status === 400 ? "Product not found." : "Could not load this product.";
      errorEl.hidden = false;
      return;
    }
    render(data);
  } catch {
    errorEl.textContent = "Could not reach the server. Is it running?";
    errorEl.hidden = false;
  }
}

init();
