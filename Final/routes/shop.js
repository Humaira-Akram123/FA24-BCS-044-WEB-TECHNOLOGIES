const express = require("express");
const mongoose = require("mongoose");

const Product = require("../models/Product");
const wrap = require("../middleware/asyncHandler");
const notFound = require("../lib/notFound");
const { S } = require("../config");
const { SORTS, parseListQuery, buildFilter, clampPage, pageUrl } = require("../lib/listQuery");

const router = express.Router();

// The four tiles under the hero. Each one links to a category.
const COLLECTIONS = [
  { category: Product.CATEGORIES[0], image: "/images/image-1.jpg", alt: "Sultan Oud perfume" },
  { category: Product.CATEGORIES[1], image: "/images/image-2.jpg", alt: "Blaze Men perfume" },
  { category: Product.CATEGORIES[2], image: "/images/image-3.jpg", alt: "Night Safari perfume" },
  { category: Product.CATEGORIES[3], image: "/images/image-4.jpg", alt: "Charming Soul perfume" },
];

// GET /  - home page: search, category filter, sort and pagination, all done by MongoDB.
router.get(
  "/",
  wrap(async (req, res) => {
    const params = parseListQuery(req.query);
    const filter = buildFilter(params);

    const total = await Product.countDocuments(filter); // Y in "Showing X of Y"
    const totalPages = Math.max(1, Math.ceil(total / S));
    const page = clampPage(req.query.page, totalPages);

    const products = await Product.find(filter)
      .sort(SORTS[params.sort])
      .skip((page - 1) * S)
      .limit(S)
      .lean();

    const categories = (await Product.distinct("category")).sort(); // only categories in the database
    const collectionEmpty = total === 0 && (await Product.countDocuments()) === 0;

    res.render("index", {
      title: "Home",
      hero: true,
      collections: COLLECTIONS,
      products,
      categories,
      params,
      page,
      totalPages,
      total,
      collectionEmpty,
      pageUrl: (n) => pageUrl(params, n),
    });
  })
);

// GET /products/:id  - product page
router.get(
  "/products/:id",
  wrap(async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return notFound(res, "Product not found"); // e.g. /products/abc

    let product;
    try {
      product = await Product.findById(id).lean();
    } catch (err) {
      if (err.name === "CastError") return notFound(res, "Product not found");
      throw err;
    }
    if (!product) return notFound(res, "Product not found"); // valid id, no such product

    res.render("product", { title: product.name, product });
  })
);

module.exports = router;
