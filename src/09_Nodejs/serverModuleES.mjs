// ES6 modules: the file extension is .mjs (or use "type": "module" in package.json)
import { createServer } from 'http';
import { myGreeting } from './myModule.js';
const port = 4000;

createServer(function (req, res) {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.write(myGreeting());
  res.end();
}).listen(port);

console.log("Running at port " + port);
