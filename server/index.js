const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;
const DATA_FILE = "./leaderboard.json";

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Ensure file exists
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]");

// Get leaderboard
app.get("/leaderboard", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data);
});

// Update leaderboard
app.post("/update", (req, res) => {
  const { username, score } = req.body;

  if (!username || !score) {
    return res.status(400).json({ message: "Missing username or score" });
  }

  const data = JSON.parse(fs.readFileSync(DATA_FILE));

 // Check if user exists in leaderboard
  const existing = data.find(entry => entry.username === username);
  if (existing) {
   
    existing.score += score; // ADD the new score to existing
  } else {
    data.push({ username, score }); // Add new user if not present
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json({ message: "Updated" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
