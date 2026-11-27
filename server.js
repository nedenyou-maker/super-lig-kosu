
const http = require("http");
const WebSocket = require("ws");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain"
  });
  res.end("Super Lig Kosu Server is running!");
});

const wss = new WebSocket.Server({ server });

function sendToGames(data) {
  const message = JSON.stringify(data);

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

wss.on("connection", (socket) => {
  console.log("Game connected");

  socket.send(JSON.stringify({
    type: "connected",
    message: "Sunucuya bağlandın!"
  }));

  socket.on("message", (message) => {
    try {
      const data = JSON.parse(message.toString());

      console.log("Received:", data);

      if (data.type === "test") {

        sendToGames({
          type: "comment",
          username: "test_izleyici",
          comment: "Hadi takımım!",
          test: true
        });

        sendToGames({
          type: "gift",
          username: "test_izleyici",
          giftName: "Rose",
          repeatCount: 1,
          diamondCount: 1,
          test: true
        });

        console.log("Test comment and gift sent!");
      }

    } catch (error) {
      console.log("Message error:", error.message);
    }
  });

  socket.on("close", () => {
    console.log("Game disconnected");
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});
