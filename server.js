const HTTP = require("http");
const FS = require("fs");
const PATH = require("path");
const PORT = process.env.PORT || 3000;
const TYPES = { ".html": "text/html", ".css": "text/css", ".png": "image/png" };

require("dotenv").config();
const pool = require("./config/db");



HTTP.createServer((req, res) => {
  let file = PATH.join("public", req.url === "/" ? "index.html" : req.url);
  FS.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    res.writeHead(200, { "Content-Type": TYPES[PATH.extname(file)] || "text/plain" });
    res.end(data);
  });
}).listen(PORT, () => console.log("Running on port " + PORT));



app.use(express.urlencoded({ extended: true }));


app.post("/messages", async (req, res) => {
    try {
        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).send("Message cannot be empty.");
        }

        if (message.length > 2000) {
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
