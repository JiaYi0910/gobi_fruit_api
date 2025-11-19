const db = require("../db");

exports.getWeeklyFruits = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT * FROM weekly_fruits 
      ORDER BY fruit_name
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
