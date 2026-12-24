const express = require("express");
const mongoose = require("mongoose");

const Product = require("../models/Product");
const wrap = require("../middleware/asyncHandler");
const notFound = require("../lib/notFound");

const router = express.Router();

const MAX_QTY = 99;

// The cart lives in the session: req.session.cart = [{ id: "<product _id>", qty: 2 }, ...]
// Only ids and quantities are stored. Names and prices are always read from MongoDB.
function getCart(req) {
  if (!Array.isArray(req.session.cart)) req.session.cart = [];
  return req.session.cart;
}

function readQty(raw) {
  const n = Number.parseInt(raw, 10);
  return Number.isInteger(n) ? n : NaN;
}

const readId = (body) => (typeof body.productId === "string" ? body.productId : "");

// GET /cart  - show the cart
router.get(
  "/",
  wrap(async (req, res) => {
    const cart = getCart(req);
    const products = await Product.find({ _id: { $in: cart.map((i) => i.id) } }).lean();
    const byId = new Map(products.map((p) => [String(p._id), p]));

    // Forget products that were deleted from the shop in the meantime.
    req.session.cart = cart.filter((i) => byId.has(i.id));

    const lines = req.session.cart.map((i) => ({ product: byId.get(i.id), qty: i.qty }));
    const itemCount = lines.reduce((sum, l) => sum + l.qty, 0);
    const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

    res.render("cart", { title: "Your cart", lines, itemCount, total });
  })
);

// POST /cart/add  - add a product (or more of it) to the cart
router.post(
  "/add",
  wrap(async (req, res) => {
    const id = readId(req.body);
    const qty = Math.max(1, readQty(req.body.qty) || 1);

    if (!mongoose.isValidObjectId(id)) return notFound(res, "Product not found");
    const product = await Product.findById(id).lean();
    if (!product) return notFound(res, "Product not found");

    if (!(product.stock > 0)) {
      req.flash("error", `${product.name} is out of stock`);
      return res.redirect(`/products/${id}`);
    }

    const cart = getCart(req);
    const line = cart.find((i) => i.id === id);
    const wanted = (line ? line.qty : 0) + qty;
    const allowed = Math.min(MAX_QTY, product.stock); // never more than we have
    const finalQty = Math.min(wanted, allowed);

    if (line) line.qty = finalQty;
    else cart.push({ id, qty: finalQty });

    if (wanted > allowed) req.flash("error", `Only ${allowed} of ${product.name} available, so the quantity was set to ${allowed}`);
    else req.flash("success", `${product.name} added to cart`);
    res.redirect("/cart");
  })
);

// POST /cart/update  - set a new quantity (0 removes the item)
router.post(
  "/update",
  wrap(async (req, res) => {
    const id = readId(req.body);
    const qty = readQty(req.body.qty);
    const cart = getCart(req);
    const line = cart.find((i) => i.id === id);

    if (!line || Number.isNaN(qty)) return res.redirect("/cart");

    if (qty < 1) {
      req.session.cart = cart.filter((i) => i.id !== id);
      return res.redirect("/cart");
    }

    const product = await Product.findById(id).lean();
    const allowed = product ? Math.min(MAX_QTY, product.stock) : 0;
    if (allowed < 1) {
      req.session.cart = cart.filter((i) => i.id !== id);
      req.flash("error", "That product is no longer available");
      return res.redirect("/cart");
    }

    line.qty = Math.min(qty, allowed);
    if (qty > allowed) req.flash("error", `Only ${allowed} of ${product.name} available`);
    res.redirect("/cart");
  })
);

// POST /cart/remove  - take one product out of the cart
router.post("/remove", (req, res) => {
  const id = readId(req.body);
  req.session.cart = getCart(req).filter((i) => i.id !== id);
  res.redirect("/cart");
});

module.exports = router;
