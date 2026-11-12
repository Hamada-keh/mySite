const HTTP = require("http");
const FS = require("fs");
const PATH = require("path");
const PORT = process.env.PORT || 3000;
const TYPES = { ".html": "text/html", ".css": "text/css", ".png": "image/png" };



HTTP.createServer((req, res) => {
  let file = PATH.join("public", req.url === "/" ? "index.html" : req.url);
  FS.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    res.writeHead(200, { "Content-Type": TYPES[PATH.extname(file)] || "text/plain" });
    res.end(data);
  });
}).listen(PORT, () => console.log("Running on port " + PORT));
