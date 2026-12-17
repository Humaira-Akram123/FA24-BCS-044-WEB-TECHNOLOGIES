const express = require("express");
const store = require("../store");
const wrap = require("../middleware/asyncHandler");
const { validateFields } = require("../validators");

const router = express.Router();

// POST /api/orders — place an order.
router.post("/", wrap(async (req, res) => {
  const { items, customer } = req.body || {};

  const errors = validateFields(customer, ["name", "email", "phone", "address"]);
  if (!Array.isArray(items) || items.length === 0) {
    errors.items = "Cart is empty.";
  }
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: "Validation failed.", details: errors });
  }

  // Build order lines from the DATABASE prices, not from anything the browser sent.
  const lines = [];
  for (const item of items) {
    const productId = Number(item?.productId);
    const qty = Number(item?.qty);
    if (!Number.isInteger(productId) || !Number.isInteger(qty) || qty < 1 || qty > 99) {
      return res.status(400).json({ error: "Each item needs a productId and a quantity from 1 to 99." });
    }
    const product = await store.getProductById(productId);
    if (!product) return res.status(404).json({ error: `Product ${productId} not found.` });
    lines.push({ productId, name: product.name, unitPrice: product.price, qty });
  }

  const total = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
  const order = await store.createOrder({
    items: lines,
    customer: {
      name: customer.name.trim(),
      email: customer.email.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
    },
    total,
  });

  res.status(201).json(order);
}));

module.exports = router;
