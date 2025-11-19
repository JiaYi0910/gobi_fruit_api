const express = require("express");
const router = express.Router();
const db = require("../db");

// =============================
// 🍊 儲存每週 AI 行銷文案
// =============================
router.post("/save", async (req, res) => {
  try {
    const { week_of, content } = req.body;

    if (!week_of || !content) {
      return res.status(400).json({ error: "week_of 和 content 都要傳" });
    }

    const sql = `
      INSERT INTO marketing_logs (week_of, content)
      VALUES (?, ?)
    `;

    const [result] = await db.query(sql, [week_of, content]);

    return res.json({
      status: "ok",
      id: result.insertId,
    });
  } catch (err) {
    console.error("[/marketing/save] error:", err);
    return res.status(500).json({ error: "server error" });
  }
});

// =============================
// 🍊 取得最近 20 筆
// =============================
router.get("/list", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, week_of, content, created_at
       FROM marketing_logs
       ORDER BY week_of DESC
       LIMIT 20`
    );
    res.json(rows);
  } catch (err) {
    console.error("[/marketing/list] error:", err);
    res.status(500).json({ error: "server error" });
  }
});

module.exports = router;
