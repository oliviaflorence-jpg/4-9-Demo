import { WebSocketServer } from "ws";
import { Message } from "./models/Message.js";

/**
 * @param {import("http").Server} server
 * @param {Set<import("ws").WebSocket>} clients
 */
export function attachWebSocket(server, clients) {
  const wss = new WebSocketServer({ server });

  wss.on("connection", (socket) => {
    clients.add(socket);
    socket.on("close", () => clients.delete(socket));

    socket.on("message", async (raw) => {
      let data;
      try {
        data = JSON.parse(raw.toString());
      } catch {
        socket.send(JSON.stringify({ type: "error", error: "invalid_json" }));
        return;
      }

      if (data?.type === "chat" && typeof data.content === "string") {
        const roomId =
          typeof data.roomId === "string" ? data.roomId : "default";
        const sender =
          typeof data.sender === "string" ? data.sender : "anonymous";

        try {
          const doc = await Message.create({
            content: data.content,
            sender,
            roomId,
          });
          const payload = JSON.stringify({
            type: "message",
            message: doc.toObject(),
          });
          for (const client of clients) {
            if (client.readyState === 1) client.send(payload);
          }
        } catch (err) {
          console.error(err);
          socket.send(
            JSON.stringify({ type: "error", error: "save_failed" })
          );
        }
        return;
      }

      socket.send(
        JSON.stringify({ type: "error", error: "unknown_message_type" })
      );
    });
  });

  return wss;
}
