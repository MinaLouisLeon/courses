// Accounts. The password is never stored: only a slow, salted hash (argon2id), and it's never sent back.
import mongoose, { Schema, type InferSchemaType, type HydratedDocument } from "mongoose";

export const ROLES = ["customer", "admin"] as const;
export type Role = (typeof ROLES)[number];

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, "Enter a valid email address"] },
    passwordHash: { type: String, required: true, select: false }, // select: false → not loaded unless asked for
    role: { type: String, enum: ROLES, default: "customer" },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.__v;
        delete ret.passwordHash; // belt and braces: even if it was selected, it never leaves the server
        return ret;
      },
    },
  },
);

export type UserFields = InferSchemaType<typeof userSchema>;
export type UserDoc = HydratedDocument<UserFields>;
export const User = (mongoose.models.User as mongoose.Model<UserFields>) ?? mongoose.model("User", userSchema);
