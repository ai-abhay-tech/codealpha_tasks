const db = require("../config/db");

exports.placeOrder = (req, res) => {
  const { user_id, total } = req.body;

  db.query(
    "INSERT INTO orders(user_id,total) VALUES(?,?)",
    [user_id, total],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Order Placed"
      });
    }
  );
};

exports.getOrders = (req, res) => {
  db.query("SELECT * FROM orders", (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};