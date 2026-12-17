// Data-access layer, now backed by MongoDB (via Mongoose).
// The routes only talk to these async functions, so this is the only file that knows about the database.

const mongoose = require("mongoose");
const seedProducts = require("./data/products");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/aven";

// ---- Schemas (the shape of each collection) ----
const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true }, // public id used by the frontend (1, 2, 3 ...)
  name: { type: String, required: true },
  price: { type: Number, required: true },
  oldPrice: Number,
  image: String,
  description: [String],
  notes: { top: String, heart: String, base: String },
  bestFor: String,
  tagline: String,
});

const orderSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true }, // simple order number: 1, 2, 3 ...
  items: [{ productId: Number, name: String, unitPrice: Number, qty: Number, _id: false }],
  customer: { name: String, email: String, phone: String, address: String },
  total: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Counter collection: gives each new order the next number safely.
const counterSchema = new mongoose.Schema({ _id: String, seq: { type: Number, default: 0 } });

const Product = mongoose.model("Product", productSchema);
const Order = mongoose.model("Order", orderSchema);
const Counter = mongoose.model("Counter", counterSchema);

const HIDE = "-_id -__v"; // never send Mongo's internal fields to the browser

// ---- Connection ----
async function connect() {
  await mongoose.connect(MONGODB_URI);
  console.log(`Connected to MongoDB (${mongoose.connection.name})`);

  // First run: fill the empty products collection from data/products.js
  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany(seedProducts);
    console.log(`Seeded ${seedProducts.length} products`);
  }
}

// ---- Data functions used by the routes ----
async function getProducts() {
  return Product.find().select(HIDE).sort({ id: 1 }).lean();
}

async function getProductById(id) {
  return Product.findOne({ id }).select(HIDE).lean();
}

async function createOrder({ items, customer, total }) {
  const counter = await Counter.findByIdAndUpdate("orders", { $inc: { seq: 1 } }, { new: true, upsert: true });
  const order = await Order.create({ id: counter.seq, items, customer, total });
  const { _id, __v, ...plain } = order.toObject();
  return plain;
}

module.exports = { connect, getProducts, getProductById, createOrder };
