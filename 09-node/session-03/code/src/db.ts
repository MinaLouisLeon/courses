// The MongoDB connection, shared by the whole app. Mongoose keeps a pool of connections and queues
// queries until the first one is ready, so routes can use models as soon as connect() has been called.
import mongoose from "mongoose";

export const DEFAULT_URI = "mongodb://127.0.0.1:27017/shoplite";

export async function connect(uri = process.env.MONGODB_URI ?? DEFAULT_URI) {
  mongoose.set("strictQuery", true); // ignore filter fields that aren't in the schema
  mongoose.connection.on("connected", () => console.log(`MongoDB connected: ${mongoose.connection.name}`));
  mongoose.connection.on("disconnected", () => console.log("MongoDB disconnected"));
  mongoose.connection.on("error", (error) => console.error("MongoDB error:", error.message));
  // serverSelectionTimeoutMS: fail after 5 s instead of 30 s when MongoDB isn't running
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}

export async function disconnect() {
  await mongoose.disconnect();
}
