const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const login = async(req,res)=>{

 const { username,password } = req.body;

 const [rows] = await db.query(
  "SELECT * FROM admins WHERE username=?",
  [username]
 );

 if(rows.length===0){

  return res.status(400).json({
   message:"Admin Not Found"
  });

 }

 const admin = rows[0];

 const match = await bcrypt.compare(
  password,
  admin.password
 );

 if(!match){

  return res.status(400).json({
   message:"Wrong Password"
  });

 }

 const token = jwt.sign(
  {
   id:admin.id
  },
  process.env.JWT_SECRET,
  {
   expiresIn:"7d"
  }
 );

 res.json({
  token
 });

};
const addFood = async(req,res)=>{

 const {
  name,
  description,
  price,
  category
 } = req.body;

 const image =
  req.file
   ? `http://localhost:5000/uploads/foods/${req.file.filename}`
   : null;

 await db.query(
 `
 INSERT INTO foods
 (name,description,price,image,category,is_available)
 VALUES (?,?,?,?,?,true)
 `,
 [
  name,
  description,
  price,
  image,
  category
 ]
 );

 res.json({
  success:true
 });

};
const getAllFoods = async(req,res)=>{

 const [rows] =
 await db.query("SELECT * FROM foods");

 res.json(rows);

};
// const deleteFood = async(req,res)=>{

//  await db.query(
//   "DELETE FROM foods WHERE id=?",
//   [req.params.id]
//  );

//  res.json({
//   success:true
//  });

// };
const deleteFood = async (req, res) => {
  await db.query(
    "DELETE FROM foods WHERE id=?",
    [req.params.id]
  );

  res.json({ success: true });
};
// const updateFood = async(req,res)=>{

//  const {
//   name,
//   description,
//   price,
//   category,
//   is_available
//  } = req.body;

//  await db.query(
//  `
//  UPDATE foods
//  SET
//  name=?,
//  description=?,
//  price=?,
//  category=?,
//  is_available=?
//  WHERE id=?
//  `,
//  [
//   name,
//   description,
//   price,
//   category,
//   is_available,
//   req.params.id
//  ]
//  );

//  res.json({
//   success:true
//  });

// };
const updateFood = async (req, res) => {
  try {
    console.log("BODY:", req.body); // 🔥 DEBUG

    const {
      name,
      description,
      price,
      category,
      is_available
    } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Name and price required"
      });
    }

    const [result] = await db.query(
      `
      UPDATE foods
      SET
        name=?,
        description=?,
        price=?,
        category=?,
        is_available=?
      WHERE id=?
      `,
      [
        name,
        description,
        Number(price),          // 🔥 FIX
        category,
        Number(is_available),   // 🔥 FIX
        req.params.id
      ]
    );

    console.log("RESULT:", result); // 🔥 DEBUG

    res.json({
      success: true,
      affectedRows: result.affectedRows
    });

  } catch (err) {
    console.log("UPDATE ERROR:", err); // 🔥 IMPORTANT
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
module.exports = {
 login,
 addFood,
 getAllFoods,
 updateFood,
 deleteFood
};