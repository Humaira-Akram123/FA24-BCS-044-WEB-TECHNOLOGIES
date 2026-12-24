// npm run seed  -> empties the products collection, then inserts exactly P products.
// Safe to run any number of times: it never leaves duplicates.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDb = require("./lib/connectDb");
const Product = require("./models/Product");
const { P, L } = require("./config");

// Stock values are mixed on purpose so every label shows up (Low stock is stock below L = 4).
const products = [
  {
    name: "Blaze Men", category: "Fresh & Citrus", price: 2400, oldPrice: 2900, stock: 18,
    image: "/images/Blaze_Men.png",
    description: "A crisp, energetic fragrance for men. Fresh citrus opens the scent and settles into a clean, woody finish that suits work and weekends.",
  },
  {
    name: "Young Lady", category: "Floral & Fruity", price: 2999, oldPrice: 3500, stock: 3,
    image: "/images/Young_Lady.png",
    description: "Young Lady is bright, pretty and easy to love. Citrus, mandarin and peony open fresh and sparkling, rose and osmanthus bring a soft floral heart, and sandalwood, patchouli and a hint of pink pepper give it a warm, grown-up finish.\nPlayful but never childish. Made for feeling put-together on an ordinary Tuesday, not just on special occasions.\nTop notes: Citrus, Peony, Mandarin. Heart notes: Rose, Osmanthus. Base notes: Patchouli, Pink Pepper, Sandalwood.\nBest for: office, daytime, everyday wear.",
  },
  {
    name: "Millionaire", category: "Woody & Aromatic", price: 2800, oldPrice: 3400, stock: 25,
    image: "/images/Millionaire.png",
    description: "A confident, polished scent with a warm woody base and a spicy aromatic lift. Made for evenings and occasions.",
  },
  {
    name: "Seven Springs", category: "Fresh & Citrus", price: 3300, oldPrice: 4200, stock: 0,
    image: "/images/Seven_Springs.png",
    description: "Cool, clean and airy, like a morning by the water. A light citrus opening dries down to a soft, fresh musk.",
  },
  {
    name: "Sultan Oud", category: "Amber & Oud", price: 3499, oldPrice: 4200, stock: 12,
    image: "/images/sultan_oud.png",
    description: "A rich, resinous fragrance built on oud and amber. Deep and long lasting, best kept for special evenings.",
  },
  {
    name: "Night Safari", category: "Woody & Aromatic", price: 2750, stock: 2,
    image: "/images/image-3.jpg",
    description: "Dark woods, herbs and a touch of spice. An adventurous scent with plenty of character.",
  },
  {
    name: "Charming Soul", category: "Floral & Fruity", price: 2650, stock: 9,
    image: "/images/image-4.jpg",
    description: "Juicy fruit over a soft bouquet of flowers. Light, cheerful and easy to wear every day.",
  },
  {
    name: "Royal Amber", category: "Amber & Oud", price: 3800, stock: 14,
    description: "Warm amber, vanilla and a hint of incense. Smooth and sweet with a lasting trail.",
  },
  {
    name: "Midnight Musk", category: "Amber & Oud", price: 3150, oldPrice: 3600, stock: 1,
    description: "Soft musk wrapped in amber and light oud. Intimate and calm, perfect for late evenings.",
  },
  {
    name: "Citrus Breeze", category: "Fresh & Citrus", price: 2250, stock: 30,
    description: "Lemon, grapefruit and green leaves for hot days. Bright, clean and refreshing.",
  },
  {
    name: "Cedar Smoke", category: "Woody & Aromatic", price: 3050, stock: 7,
    description: "Cedar and smoky vetiver with an aromatic edge. Dry, warm and quietly strong.",
  },
  {
    name: "Rose Garden", category: "Floral & Fruity", price: 2900, oldPrice: 3300, stock: 11,
    description: "Fresh rose petals with a little raspberry and white musk. Romantic and graceful.",
  },
];

async function run() {
  if (products.length !== P) {
    console.error(`seed.js has ${products.length} products but P is ${P}. Fix one of them.`);
    process.exit(1);
  }
  await connectDb();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products (Low stock label below ${L}).`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("Seeding failed:", err.message);
  process.exit(1);
});
