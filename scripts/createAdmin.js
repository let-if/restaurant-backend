require("dotenv").config();
const bcrypt = require("bcryptjs");
const path = require("path");

// FIXED PATH ↓↓↓
const db = require(path.join(__dirname, "../src/config/db"));

async function createAdmin() {
  try {
    const username = "admin";
    const password = "123456";

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      "INSERT INTO admins (username, password) VALUES (?, ?)",
      [username, hashedPassword]
    );

    console.log("✅ Admin created successfully");

    process.exit();
  } catch (err) {
    console.log("❌ Error:", err.message);
    process.exit(1);
  }
}

createAdmin();