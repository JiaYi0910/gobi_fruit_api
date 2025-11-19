const db = require("../db");

exports.getAllOrders = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT o.*, c.name as customer_name, c.phone, c.address
      FROM orders o
      JOIN customers c ON o.customer_id = c.id
      ORDER BY o.order_date DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrderDetail = async (req, res) => {
  try {
    const orderId = req.params.id;

    const [order] = await db.query(`
      SELECT o.*, c.name, c.phone, c.address
      FROM orders o
      JOIN customers c ON o.customer_id = c.id
      WHERE o.id = ?
    `, [orderId]);

    const [items] = await db.query(`
      SELECT * FROM order_items WHERE order_id = ?
    `, [orderId]);

    res.json({
      order: order[0],
      items: items
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
