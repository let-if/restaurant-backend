const db = require("../config/db");

// GET ALL FOODS FROM DATABASE
const getFoods = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM foods WHERE is_available = TRUE"
    );

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getFoods };