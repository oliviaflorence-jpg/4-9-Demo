import "dotenv/config";
import http from "http";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";
import { attachWebSocket } from "./websocket.js";

const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI");
  process.exit(1);
}

await connectDatabase(MONGODB_URI);

const app = createApp();
const server = http.createServer(app);
const clients = new Set();

attachWebSocket(server, clients);

server.listen(PORT, () => {
  console.log(`HTTP + WebSocket listening on http://localhost:${PORT}`);
});
