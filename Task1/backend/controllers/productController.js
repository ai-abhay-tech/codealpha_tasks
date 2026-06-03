const db = require("../config/db");

exports.getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

exports.addProduct = (req, res) => {
  const { name, description, price, image } = req.body;

  db.query(
    "INSERT INTO products(name,description,price,image) VALUES(?,?,?,?)",
    [name, description, price, image],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Product Added"
      });
    }
  );
};