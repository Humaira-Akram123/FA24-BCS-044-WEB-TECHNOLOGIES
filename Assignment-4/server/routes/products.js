const express = require("express");
const store = require("../store");
const wrap = require("../middleware/asyncHandler");

const router = express.Router();

// GET /api/products — list all products
router.get("/", wrap(async (req, res) => {
  res.status(200).json(await store.getProducts());
}));

// GET /api/products/:id — one product
router.get("/:id", wrap(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Product id must be a whole number." });
  }
  const product = await store.getProductById(id);
  if (!product) return res.status(404).json({ error: `Product ${id} not found.` });
  res.status(200).json(product);
}));

module.exports = router;
