// const express = require("express");
// const router = express.Router();

// const { placeOrder } = require("../controllers/orderController");

// router.post("/", placeOrder);

// module.exports = router
const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/", async (req, res) => {
  try {
    console.log("🔥 ORDER RECEIVED:", req.body);

    const {
      customer_name,
      phone,
      address,
      items,
      total_amount,
    } = req.body;

    if (!customer_name || !phone || !address) {
      return res.status(400).json({
        message: "Missing required fields",
        received: req.body,
      });
    }

    const sql = `
      INSERT INTO orders 
      (customer_name, phone, address, items, total_amount, subtotal, delivery_fee)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const subtotal = total_amount || 0;
    const delivery_fee = 0;

    const [result] = await db.execute(sql, [
      customer_name,
      phone,
      address,
      JSON.stringify(items || []),
      total_amount || 0,
      subtotal,
      delivery_fee,
    ]);

    res.json({
      success: true,
      orderId: result.insertId,
    });

  } catch (err) {
    console.log("🔥 ORDER ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});
// router.get("/:id", async (req, res) => {
//   try {
//     const { id } = req.params;

//     const [rows] = await db.execute(
//       "SELECT * FROM orders WHERE id = ?",
//       [id]
//     );

//     if (rows.length === 0) {
//       return res.status(404).json({
//         message: "Order not found",
//       });
//     }

//     const order = rows[0];

//     // parse items (stored as JSON string)
//     order.items = JSON.parse(order.items || "[]");

//     res.json(order);

//   } catch (err) {
//     console.log("GET ORDER ERROR:", err);
//     res.status(500).json({
//       message: err.message,
//     });
//   }
// });
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.execute(
      "SELECT * FROM orders WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    const order = rows[0];

    // SAFE parsing (prevents crash)
    try {
      order.items = JSON.parse(order.items);
    } catch (e) {
      order.items = [];
    }

    res.json(order);
  } catch (err) {
    console.log("GET ORDER ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;