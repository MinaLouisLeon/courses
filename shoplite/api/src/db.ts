// The MongoDB connection (Session 3).
import mongoose from "mongoose";

export async function connect(uri: string) {
  mongoose.set("strictQuery", true);
  mongoose.connection.on("disconnected", () => console.warn("MongoDB disconnected"));
  mongoose.connection.on("error", (error) => console.error("MongoDB error:", error.message));
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}

export const disconnect = () => mongoose.disconnect();

export const isConnected = () => mongoose.connection.readyState === 1;
