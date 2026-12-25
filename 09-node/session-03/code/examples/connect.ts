// Shared by the examples: connects to MONGODB_URI (your local MongoDB or Atlas, from .env). If nothing answers,
// it starts a throwaway in-memory MongoDB instead, so the examples still run (the data disappears at the end).
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memory: MongoMemoryServer | undefined;

export async function connect(dbName = "shoplite_examples") {
  const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017";
  try {
    await mongoose.connect(uri, { dbName, serverSelectionTimeoutMS: 2000 });
    console.log(`Connected to ${uri.replace(/\/\/[^@]*@/, "//***@")} (database "${dbName}")`);
  } catch {
    console.log(`No MongoDB at ${uri}: using an in-memory one for this run`);
    memory = await MongoMemoryServer.create();
    await mongoose.connect(memory.getUri(), { dbName });
  }
}

export async function disconnect() {
  await mongoose.disconnect();
  await memory?.stop();
}
