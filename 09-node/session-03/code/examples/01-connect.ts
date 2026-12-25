// 01 · Connecting to MongoDB:  npm run example 01
// Needs MongoDB running locally (mongodb://127.0.0.1:27017) or MONGODB_URI in .env (Atlas). See README.md.
import mongoose from "mongoose";
import { connect, disconnect } from "./connect.ts";

// Connection events: useful in logs
mongoose.connection.on("connected", () => console.log("event: connected"));
mongoose.connection.on("disconnected", () => console.log("event: disconnected"));

await connect();

// readyState: 0 disconnected, 1 connected, 2 connecting, 3 disconnecting
console.log("readyState:", mongoose.connection.readyState);

// Ask the server about itself
const admin = mongoose.connection.db!.admin();
console.log("ping:", await admin.ping());
const { version } = await admin.serverInfo();
console.log("MongoDB version:", version);
const { databases } = await admin.listDatabases();
console.log("databases:", databases.map((d) => d.name).join(", "));

await disconnect();
