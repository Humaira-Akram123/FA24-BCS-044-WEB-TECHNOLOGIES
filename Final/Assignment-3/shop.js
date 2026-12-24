// index.html — load products.json with fetch and render the grid.

const grid = document.getElementById("product-grid");

function productCardHTML(p) {
  const onSale = p.oldPrice && p.oldPrice > p.price;
  return `
    <div class="col-6 col-lg-3">
      <div class="product-card">
        ${onSale ? '<span class="badge-sale">ON SALE</span>' : ""}
        <img src="${p.image}" alt="${p.name} perfume">
        <p class="product-name">${p.name}</p>
        <span class="price">${formatPKR(p.price)}</span>${
          onSale ? `<span class="price price-old">${formatPKR(p.oldPrice)}</span>` : ""
        }
        <button type="button" class="btn btn-add w-100 mt-3" data-id="${p.id}">Add to Cart</button>
      </div>
    </div>`;
}

async function loadProducts() {
  try {
    const res = await fetch("products.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const products = await res.json();
    grid.innerHTML = products.map(productCardHTML).join("");
  } catch (err) {
    grid.innerHTML = `<p class="text-center text-danger">Could not load products (${err.message}). Open the site through a local server, not by double-clicking the file.</p>`;
  }
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-add");
  if (!btn) return;
  addToCart(btn.dataset.id);
  btn.textContent = "Added ✓";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Add to Cart";
    btn.disabled = false;
  }, 900);
});

loadProducts();
