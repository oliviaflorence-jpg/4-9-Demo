import express from "express";
import cors from "cors";
import { messagesRouter } from "./routes/messages.js";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/messages", messagesRouter);

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: "internal_server_error" });
  });

  return app;
}
