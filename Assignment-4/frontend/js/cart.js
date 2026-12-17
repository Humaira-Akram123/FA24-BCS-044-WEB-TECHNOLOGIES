
const CART_KEY = "aven-cart";

const formatPKR = (n) =>
  `Rs.${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PKR`;

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(data)) return [];
    return data.filter((i) => i && Number.isInteger(i.id) && Number.isInteger(i.qty) && i.qty > 0);
  } catch {
    return [];
  }
}

let cart = loadCart(); 

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
   
  }
  updateCartCount();
}

function addToCart(id) {
  const item = cart.find((i) => i.id === id);
  if (item) item.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
}

function setQty(id, qty) {
  if (qty < 1) return removeFromCart(id);
  cart = cart.map((i) => (i.id === id ? { ...i, qty } : i));
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

const cartCount = () => cart.reduce((sum, i) => sum + i.qty, 0);

function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (!el) return;
  const n = cartCount();
  el.textContent = n;
  el.hidden = n === 0;
}

document.addEventListener("DOMContentLoaded", updateCartCount);
