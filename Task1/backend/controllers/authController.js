const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
    [name, email, hashedPassword, role],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "User Registered"
      });
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({
          message: "User Not Found"
        });
      }

      const validPassword = await bcrypt.compare(
        password,
        result[0].password
      );

      if (!validPassword) {
        return res.status(400).json({
          message: "Invalid Password"
        });
      }

      const token = jwt.sign(
        {
          id: result[0].id,
          role: result[0].role
        },
        "secretkey",
        { expiresIn: "1d" }
      );

      res.json({
        token,
        user: result[0]
      });
    }
  );
};