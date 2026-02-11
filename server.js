const express = require("express");
const mysql = require("mysql");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// DATABASE
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "nationalsite"
});

db.connect(err => {
  if (err) console.log("DB Error:", err);
  else console.log("Database connected!");
});

// ================= JOIN =================
app.post("/join", (req, res) => {
  const { name, email, state } = req.body;

  if (!name || !email || !state) {
    return res.status(400).send("All fields required!");
  }

  db.query(
    "INSERT INTO members (name,email,state) VALUES (?,?,?)",
    [name, email, state],
    (err) => {
      if (err) {
        console.log(err);
        res.status(500).send("Database error");
      } else {
        res.send("Member Added Successfully 🎉");
      }
    }
  );
});

// ================= ADMIN NEWS POST =================
app.post("/add-news", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).send("All fields required!");
  }

  db.query(
    "INSERT INTO news (title,content) VALUES (?,?)",
    [title, content],
    (err) => {
      if (err) {
        console.log(err);
        res.status(500).send("Database error");
      } else {
        res.send("News Posted Successfully 📰");
      }
    }
  );
});

// ================= GET NEWS =================
app.get("/news", (req, res) => {
  db.query("SELECT * FROM news ORDER BY id DESC", (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).send("DB error");
    } else {
      res.json(result);
    }
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
