import { Router } from "express";
import { Message } from "../models/Message.js";

export const messagesRouter = Router();

messagesRouter.get("/", async (req, res, next) => {
  try {
    const { roomId, limit = "50" } = req.query;
    const q = roomId ? { roomId: String(roomId) } : {};
    const items = await Message.find(q)
      .sort({ createdAt: -1 })
      .limit(Math.min(Number(limit) || 50, 200))
      .lean();
    res.json({ messages: items.reverse() });
  } catch (err) {
    next(err);
  }
});

messagesRouter.post("/", async (req, res, next) => {
  try {
    const { content, sender, roomId } = req.body ?? {};
    if (!content || typeof content !== "string") {
      res.status(400).json({ error: "content is required" });
      return;
    }
    const doc = await Message.create({
      content,
      sender: typeof sender === "string" ? sender : undefined,
      roomId: typeof roomId === "string" ? roomId : undefined,
    });
    res.status(201).json({ message: doc.toObject() });
  } catch (err) {
    next(err);
  }
});
