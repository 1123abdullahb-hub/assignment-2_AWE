const express = require("express");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const dbPath = path.join(__dirname, "campusconnect.db");
const db = new sqlite3.Database(dbPath);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "..", "frontend")));

db.serialize(() => {
  db.run("DROP TABLE IF EXISTS students");
  db.run("CREATE TABLE students (id INTEGER PRIMARY KEY, username TEXT, password TEXT, name TEXT)");
  const insert = db.prepare("INSERT INTO students (username, password, name) VALUES (?, ?, ?)");
  insert.run("alice", "student123", "Alice Khan");
  insert.run("bilal", "campus456", "Bilal Ahmed");
  insert.finalize();
});

function loginResult(req, res, query) {
  db.all(query, (error, rows) => {
    if (error) {
      return res.status(500).json({ success: false, error: "Database error" });
    }
    res.json({ success: rows.length > 0, user: rows[0] || null });
  });
}

// DELIBERATELY INSECURE: demonstration only. Never use this in production.
app.post("/login/insecure", (req, res) => {
  const { username = "", password = "" } = req.body;
  const query = `SELECT id, username, name FROM students WHERE username = '${username}' AND password = '${password}'`;
  loginResult(req, res, query);
});

// SECURE: ? placeholders are bound by SQLite at execution time.
app.post("/login/secure", (req, res) => {
  const { username = "", password = "" } = req.body;
  const query = "SELECT id, username, name FROM students WHERE username = ? AND password = ?";
  db.all(query, [username, password], (error, rows) => {
    if (error) {
      return res.status(500).json({ success: false, error: "Database error" });
    }
    res.json({ success: rows.length > 0, user: rows[0] || null });
  });
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Task 1 running at http://localhost:${port}`);
});
