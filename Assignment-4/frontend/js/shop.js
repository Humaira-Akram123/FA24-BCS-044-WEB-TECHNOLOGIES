// index.html — load products from GET /api/products and render the grid.

const grid = document.getElementById("product-grid");

function productCardHTML(p) {
  const onSale = p.oldPrice && p.oldPrice > p.price;
  return `
    <div class="col-6 col-lg-3">
      <div class="product-card">
        ${onSale ? '<span class="badge-sale">ON SALE</span>' : ""}
        <a class="product-link" href="product.html?id=${p.id}">
          <img src="${p.image}" alt="${p.name} perfume">
          <p class="product-name">${p.name}</p>
        </a>
        <span class="price">${formatPKR(p.price)}</span>${
          onSale ? `<span class="price price-old">${formatPKR(p.oldPrice)}</span>` : ""
        }
        <button type="button" class="btn btn-add w-100 mt-3" data-id="${p.id}">Add to Cart</button>
      </div>
    </div>`;
}

async function loadProducts() {
  try {
    const { ok, status, data: products } = await api("/api/products");
    if (!ok) throw new Error(`HTTP ${status}`);
    grid.innerHTML = products.map(productCardHTML).join("");
  } catch (err) {
    grid.innerHTML = `<p class="text-center text-danger">Could not load products (${err.message}). Is the server running? (cd server &amp;&amp; npm start)</p>`;
  }
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-add");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
  btn.textContent = "Added ✓";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Add to Cart";
    btn.disabled = false;
  }, 900);
});

loadProducts();
