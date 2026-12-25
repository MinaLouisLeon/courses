// /api/auth: create an account, sign in, and "who am I?".
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { HttpError } from "../middleware/errors.ts";
import { requireAuth } from "../middleware/auth.ts";
import { validate } from "../middleware/validate.ts";
import { User } from "../models/User.ts";
import { loginInput, passwordInput, registerInput } from "../schemas.ts";
import { dummyHash, hashPassword, verifyPassword } from "../services/passwords.ts";
import type { Tokens } from "../services/tokens.ts";

export function authRouter(tokens: Tokens, { limit = 10 } = {}) {
  const router = Router();
  // Slow down password guessing: 10 attempts per 15 minutes per address
  const limiter = rateLimit({ windowMs: 15 * 60_000, limit, standardHeaders: "draft-8", legacyHeaders: false, message: { message: "Too many attempts. Try again in 15 minutes.", fields: {} } });

  const session = async (user: { _id: unknown; role: "customer" | "admin" }, json: unknown) => ({
    token: await tokens.sign({ id: String(user._id), role: user.role }),
    user: json,
  });

  router.post("/register", limiter, validate({ body: registerInput }), async (req, res) => {
    const { name, email, password } = req.body;
    // The unique index on email answers 409 if it's taken (Session 3's error mapping)
    const user = await User.create({ name, email, passwordHash: await hashPassword(password) });
    res.status(201).json(await session(user, user.toJSON()));
  });

  router.post("/login", limiter, validate({ body: loginInput }), async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+passwordHash"); // select: false needs asking for
    // Same message, and the same work, whether the email is unknown or the password is wrong
    const ok = await verifyPassword(user?.passwordHash ?? (await dummyHash()), password);
    if (!user || !ok) throw new HttpError(401, "Wrong email or password.");
    res.json(await session(user, user.toJSON()));
  });

  router.get("/me", requireAuth, async (req, res) => {
    const user = await User.findById(req.user!.id);
    if (!user) throw new HttpError(401, "Please sign in again.");
    res.json(user);
  });

  // Change the password: the current one is required, so a stolen token alone can't take over the account
  router.patch("/password", requireAuth, limiter, validate({ body: passwordInput }), async (req, res) => {
    const user = await User.findById(req.user!.id).select("+passwordHash");
    if (!user) throw new HttpError(401, "Please sign in again.");
    if (!(await verifyPassword(user.passwordHash, req.body.current))) {
      throw new HttpError(400, "Please check the highlighted fields.", { current: "That isn't your current password" });
    }
    user.passwordHash = await hashPassword(req.body.next);
    await user.save();
    res.sendStatus(204);
  });

  return router;
}
