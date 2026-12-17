const express = require("express");
const path = require("path");

const store = require("./store");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const productsRouter = require("./routes/products");
const ordersRouter = require("./routes/orders");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // parse JSON request bodies
app.use(logger);         // custom middleware: request logger

app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);

// Any other /api path: JSON 404 (instead of Express's default HTML page)
app.use("/api", (req, res) => {
  res.status(404).json({ error: `No such endpoint: ${req.method} ${req.originalUrl}` });
});

// Serve the frontend from the same server (same origin, so no CORS setup needed)
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.use(errorHandler);

// Connect to MongoDB first, then start accepting requests.
store.connect()
  .then(() => {
    app.listen(PORT, () => console.log(`Aven server running at http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    console.error("Is MongoDB running? Or set MONGODB_URI to your Atlas connection string.");
    process.exit(1);
  });
