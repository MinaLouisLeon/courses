// Contact-form messages, for the staff to answer.
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const messageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true },
    topic: { type: String, enum: ["order", "product", "return", "other"], default: "other" },
    order: { type: String, default: "" },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
  },
  { timestamps: true },
);

export type MessageFields = InferSchemaType<typeof messageSchema>;
export const Message = (mongoose.models.Message as mongoose.Model<MessageFields>) ?? mongoose.model("Message", messageSchema);
