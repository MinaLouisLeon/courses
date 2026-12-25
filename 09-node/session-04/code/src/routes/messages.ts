// /api/messages: the contact form.
import { Router } from "express";
import { validate } from "../middleware/validate.ts";
import { Message } from "../models/Message.ts";
import { messageInput } from "../schemas.ts";

export function messagesRouter() {
  const router = Router();
  router.post("/", validate({ body: messageInput }), async (req, res) => {
    const message = await Message.create(req.body);
    res.status(201).json({ id: String(message._id) });
  });
  return router;
}
