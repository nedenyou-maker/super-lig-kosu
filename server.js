
const http = require("http");
const WebSocket = require("ws");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Super Lig Kosu Server is running!");
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (socket) => {
  console.log("Game connected");

  socket.send(JSON.stringify({
    type: "connected",
    message: "Sunucuya bağlandın!"
  }));

  socket.on("message", (message) => {
    console.log("Received:", message.toString());
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});
