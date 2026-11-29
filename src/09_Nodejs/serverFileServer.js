const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const port = process.env.PORT || 4000;

http.createServer(function (req, res) {
  let pathname = url.parse(req.url, true).pathname;
  //handle root
  if (pathname === "/") pathname = "/index";
  //add .html if not specified
  if (!pathname.toLowerCase().endsWith(".html")) pathname += ".html";
  const root = path.join(__dirname, "www");
  const filename = path.join(root, pathname);
  //do not serve files outside the www folder (e.g. /../secret)
  if (!filename.startsWith(root + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/html' });
    return res.end("403 Forbidden");
  }
  fs.readFile(filename, function (err, data) {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      return res.end("404 Not Found");
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(data);
    res.end();
  });
}).listen(port);

console.log("Running at port " + port);
