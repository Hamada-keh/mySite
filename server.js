
require("dotenv").config();

const express = require("express");
const path = require("path");
const pool = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true })); // Middleware

app.use(express.static(path.join(__dirname, "public"))); // Serve your website from the public folder

app.post("/messages", async (req, res) => { // Receive visitor messages
  try {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
        return res.status(400).send("Message cannot be empty.");
    }

    if (message.length > 3000) {
        return res.status(400).send("Message is too long.");
    }

    await pool.query(
        "INSERT INTO messages (message) VALUES ($1)",
        [message.trim()]
    );

    res.send("Message submitted successfully!");

  } catch (error) {
      console.error(error);
      res.status(500).send("Something went wrong.");
  }
});

app.get("/messages", async (req, res) => {
  const result = await pool.query("SELECT * FROM messages ORDER BY created_at DESC");
  res.json(result.rows);   // the table content, as JSON
});

app.listen(PORT, () => { // Start server
    console.log("Running on port " + PORT);
});
