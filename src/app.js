const express = require("express");
const cors = require("cors");

const foodRoutes = require("./routes/foodRoutes");
const orderRoutes = require("./routes/orderRoutes");
const app = express();
const adminRoutes =
 require("./routes/adminRoutes");

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/orders", orderRoutes);
// TEST ROUTE
app.use(
 "/api/admin",
 adminRoutes
);
app.get("/test", (req, res) => {
  res.json({ ok: true, message: "TEST WORKING" });
});

// ROOT ROUTE
app.get("/", (req, res) => {
  res.json({
    message: "Mimi's Restaurant API Running",
  });
});

// FOOD ROUTES
app.use("/api/foods", foodRoutes);

module.exports = app;