const mongoose = require("mongoose");

// Fragrance families: they are also the four "collections" tiles on the home page.
const CATEGORIES = ["Amber & Oud", "Fresh & Citrus", "Woody & Aromatic", "Floral & Fruity"];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required."], trim: true },
    price: {
      type: Number,
      required: [true, "Price is required."],
      min: [0, "Price cannot be below 0."],
    },
    // Optional "was" price: when it is higher than price the card shows ON SALE.
    oldPrice: { type: Number, min: [0, "Old price cannot be below 0."] },
    category: {
      type: String,
      required: [true, "Category is required."],
      enum: { values: CATEGORIES, message: "Choose a valid category." },
    },
    image: { type: String, trim: true },
    description: { type: String, trim: true },
    stock: {
      type: Number,
      min: [0, "Stock cannot be below 0."],
      default: 10,
      validate: { validator: Number.isInteger, message: "Stock must be a whole number." },
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
Product.CATEGORIES = CATEGORIES;

module.exports = Product;
