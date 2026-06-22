// const { createOrder } = require("../models/Order");

// const placeOrder = async (req, res) => {
//   try {
//     const order = req.body;

//     const result = await createOrder(order);

//     res.json({
//       success: true,
//       message: "Order placed successfully",
//       orderId: result.insertId,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Order failed",
//       error: error.message,
//     });
//   }
// };

// module.exports = { placeOrder };
const { createOrder } = require("../models/Order");

const placeOrder = async (req, res) => {
  try {
    const order = req.body;

    const result = await createOrder(order);

    res.json({
      success: true,
      orderId: result.insertId,
      message: "Order placed successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = { placeOrder };