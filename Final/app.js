require("dotenv").config();
const path = require("path");
const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");

const connectDb = require("./lib/connectDb");
const logger = require("./middleware/logger");
const shopRoutes = require("./routes/shop");
const adminRoutes = require("./routes/admin");
const cartRoutes = require("./routes/cart");
const { L } = require("./config");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 1. Static files first, so CSS and images never reach the session/logger code.
app.use(express.static(path.join(__dirname, "public")));
app.use(logger);
app.use(express.urlencoded({ extended: false })); // read HTML form posts into req.body

// 2. Sessions (cookie is httpOnly, so page JavaScript cannot read it) and flash messages.
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-only-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 1000 * 60 * 60 * 2 },
  })
);
app.use(flash());

// 3. Values every view can use.
app.use((req, res, next) => {
  res.locals.isAdmin = Boolean(req.session && req.session.isAdmin);
  res.locals.flashSuccess = req.flash("success");
  res.locals.flashError = req.flash("error");
  res.locals.cartCount = Array.isArray(req.session && req.session.cart)
    ? req.session.cart.reduce((sum, i) => sum + i.qty, 0)
    : 0;
  res.locals.L = L;
  res.locals.formatPKR = (n) =>
    `Rs.${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PKR`;
  // Stored image paths may be "images/x.png" or "/images/x.png": make both work on every page.
  res.locals.imgSrc = (image) => {
    if (!image) return "/images/placeholder.svg";
    return /^(https?:)?\/\//.test(image) || image.startsWith("/") ? image : `/${image}`;
  };
  next();
});

// 4. Routes
app.use("/", shopRoutes);
app.use("/cart", cartRoutes);
app.use("/admin", adminRoutes);

// 5. Anything else: styled 404
app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found", message: "Page not found" });
});

// 6. Error handler (four parameters, registered last): log details, show a generic page.
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).render("500", { title: "Something went wrong" });
});

connectDb().then(() => {
  app.listen(PORT, () => console.log(`Aven server running at http://localhost:${PORT}`));
});
