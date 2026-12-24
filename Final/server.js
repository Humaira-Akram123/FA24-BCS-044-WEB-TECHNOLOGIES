const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Wireless Mouse", price: 25 },
  { id: 3, name: "Mechanical Keyboard", price: 90 },
  { id: 4, name: "Monitor", price: 300 },
  { id: 5, name: "Headphones", price: 150 },
  { id: 6, name: "Webcam", price: 60 }
];


app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});


app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
