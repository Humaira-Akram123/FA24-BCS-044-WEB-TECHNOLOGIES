const express = require("express");
const mongoose = require("mongoose");

const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");
const wrap = require("../middleware/asyncHandler");
const notFound = require("../lib/notFound");

const router = express.Router();

// ---------- Login (the only /admin pages that do not need a login) ----------

router.get("/login", (req, res) => {
  if (req.session.isAdmin) return res.redirect("/admin/products");
  res.render("admin/login", { title: "Admin login", loginError: null });
});

router.post("/login", (req, res, next) => {
  const expected = process.env.ADMIN_PASSWORD;
  const given = typeof req.body.password === "string" ? req.body.password : "";

  if (!expected || given !== expected) {
    return res
      .status(401)
      .render("admin/login", { title: "Admin login", loginError: "Incorrect password. Please try again." });
  }

  // New session id on login (stops session fixation), then remember that this visitor is the admin.
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.isAdmin = true;
    res.redirect("/admin/products");
  });
});

// ---------- Everything below this line needs a login ----------
router.use(requireAdmin);

router.get("/", (req, res) => res.redirect("/admin/products"));

router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

// ---------- Helpers for the product form ----------

const FIELDS = ["name", "category", "price", "oldPrice", "stock", "image", "description"];
const OPTIONAL = ["oldPrice", "image", "description"];
const LABELS = { price: "Price", oldPrice: "Old price", stock: "Stock" };

// Take only the fields we expect (nothing else from the form can reach the database).
// data  = values to save.  unset = optional fields that were left empty (removed on edit).
function readForm(body) {
  const data = {};
  const unset = {};
  for (const field of FIELDS) {
    const raw = typeof body[field] === "string" ? body[field].trim() : "";
    if (raw !== "") data[field] = raw;
    else if (OPTIONAL.includes(field)) unset[field] = "";
    else if (field === "stock") data.stock = 10; // blank stock -> default of 10
    // a blank required field stays missing, so validation reports "... is required"
  }
  return { data, unset };
}

// Turn a Mongoose error into a list of readable messages (one per problem).
function messagesFrom(err) {
  return Object.values(err.errors).map((e) =>
    e.name === "CastError" ? `${LABELS[e.path] || e.path} must be a number.` : e.message
  );
}

// Validate with the model first so that EVERY problem is reported together.
function checkForm(data) {
  const error = new Product(data).validateSync();
  return error ? messagesFrom(error) : [];
}

function showForm(res, status, { values, errors = [], action, heading, submitLabel }) {
  res.status(status).render("admin/form", {
    title: heading,
    values,
    errors,
    action,
    heading,
    submitLabel,
    categories: Product.CATEGORIES,
  });
}

// ---------- Product list ----------

router.get(
  "/products",
  wrap(async (req, res) => {
    const products = await Product.find().sort({ createdAt: -1, _id: -1 }).lean();
    res.render("admin/products", { title: "Manage products", products });
  })
);

// ---------- Create ----------

router.get("/products/new", (req, res) => {
  showForm(res, 200, { values: {}, action: "/admin/products", heading: "Add product", submitLabel: "Create product" });
});

router.post(
  "/products",
  wrap(async (req, res) => {
    const { data } = readForm(req.body);
    const errors = checkForm(data);
    if (errors.length) {
      return showForm(res, 422, {
        values: req.body, errors, action: "/admin/products", heading: "Add product", submitLabel: "Create product",
      });
    }
    await Product.create(data);
    req.flash("success", "Product created");
    res.redirect("/admin/products"); // post/redirect/get: a refresh will not post again
  })
);

// ---------- Edit ----------

router.get(
  "/products/:id/edit",
  wrap(async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return notFound(res);
    const product = await Product.findById(id).lean();
    if (!product) return notFound(res);
    showForm(res, 200, {
      values: product, action: `/admin/products/${id}`, heading: "Edit product", submitLabel: "Save changes",
    });
  })
);

router.post(
  "/products/:id",
  wrap(async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return notFound(res);
    if (!(await Product.exists({ _id: id }))) return notFound(res);

    const { data, unset } = readForm(req.body);
    const errors = checkForm(data);
    if (errors.length) {
      return showForm(res, 422, {
        values: req.body, errors, action: `/admin/products/${id}`, heading: "Edit product", submitLabel: "Save changes",
      });
    }

    const update = { $set: data };
    if (Object.keys(unset).length) update.$unset = unset;
    await Product.findByIdAndUpdate(id, update, { runValidators: true, new: true });

    req.flash("success", "Product updated");
    res.redirect("/admin/products");
  })
);

// ---------- Delete ----------

router.post(
  "/products/:id/delete",
  wrap(async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return notFound(res);
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return notFound(res);
    req.flash("success", "Product deleted");
    res.redirect("/admin/products");
  })
);

module.exports = router;
