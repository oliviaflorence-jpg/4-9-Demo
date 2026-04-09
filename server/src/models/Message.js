import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    content: { type: String, required: true, trim: true, maxlength: 4000 },
    sender: { type: String, trim: true, default: "anonymous" },
    roomId: { type: String, trim: true, default: "default" },
  },
  { timestamps: true }
);

messageSchema.index({ roomId: 1, createdAt: -1 });

export const Message = mongoose.model("Message", messageSchema);
