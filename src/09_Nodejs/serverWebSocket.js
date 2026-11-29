const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 4001 });

wss.on('connection', function connection(ws) {
  console.log('Client connected');
  const interval = setInterval(() => {
    ws.send((new Date).toLocaleTimeString());
  }, 1000);
  ws.on("close", () => {
    clearInterval(interval);
    console.log("Client disconnected");
  });
  ws.onerror = function () {
    console.log("Some Error occurred");
  };
});
console.log("WebSocket server listening at port 4001");
