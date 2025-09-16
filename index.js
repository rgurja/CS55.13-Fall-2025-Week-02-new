// CS55-13-Fall-2025-Week-02-new
//  web server using node.js http package

const http = require("http");
const fs = require("fs");
const path = require("path");

// Set server port
const PORT = 3000;

// Create the server
const server = http.createServer((req, res) => {
  // Route: serve JSON data
  if (req.url === "/data" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    fs.readFile(path.join(__dirname, "data.json"), "utf8", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading JSON file");
      } else {
        res.end(data);
      }
    });
  }
  // Route: serve HTML page
  else if (req.url === "/" || req.url === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html" });
    fs.readFile(path.join(__dirname, "index.html"), "utf8", (err, html) => {
      if (err) {
        res.writeHead(500);
        res.end("Error loading index.html");
      } else {
        res.end(html);
      }
    });
  }
  // Fallback route
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
  }
});

// Start the server
server.listen(5500, "127.0.0.1");
