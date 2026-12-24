// Shared by app.js and seed.js: connect to MongoDB or stop with a clear message.
const mongoose = require("mongoose");

module.exports = async function connectDb() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("MONGO_URI is not set. Copy .env.example to .env and fill it in.");
    process.exit(1);
  }
  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error(`Could not connect to MongoDB: ${err.message}`);
    console.error("Check MONGO_URI in your .env file and make sure MongoDB is running.");
    process.exit(1);
  }
};
