const db = require("../db");

exports.saveMarketingLog = async (req, res) => {
  try {
    const { week_of, content } = req.body;

    await db.query(
      "INSERT INTO marketing_logs (week_of, content) VALUES (?, ?)",
      [week_of, content]
    );

    res.json({ message: "saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLogs = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM marketing_logs ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
