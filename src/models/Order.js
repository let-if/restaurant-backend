// const db = require("../config/db");

// const createOrder = async (order) => {
//   const sql = `
//     INSERT INTO orders 
//     (customer_name, phone, address, items, total_price, payment_method, created_at)
//     VALUES (?, ?, ?, ?, ?, ?, NOW())
//   `;

//   const [result] = await db.execute(sql, [
//     order.customer_name,
//     order.phone,
//     order.address,
//     JSON.stringify(order.items),
//     order.total_price,
//     order.payment_method,
//   ]);

//   return result;
// };

// module.exports = { createOrder };
const db = require("../config/db");

const createOrder = async (order) => {
  const sql = `
    INSERT INTO orders 
    (customer_name, phone, address, items, total_price, payment_method, created_at)
    VALUES (?, ?, ?, ?, ?, ?, NOW())
  `;

  const [result] = await db.execute(sql, [
    order.customer_name,
    order.phone,
    order.address,
    JSON.stringify(order.items),
    order.total_price,
    order.payment_method,
  ]);

  return result;
};

module.exports = { createOrder };