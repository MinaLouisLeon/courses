// Before each test file: a private, in-memory MongoDB (mongodb-memory-server), so tests never touch your real data.
// The first run downloads a MongoDB binary (about 100 MB) into node_modules/.cache.
import { afterAll, afterEach, beforeAll } from "vitest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let server: MongoMemoryServer;

beforeAll(async () => {
  server = await MongoMemoryServer.create();
  await mongoose.connect(server.getUri());
});

afterEach(async () => {
  // Every test starts with empty collections (but keeps the indexes, so unique slugs are still enforced)
  const collections = await mongoose.connection.db!.collections();
  await Promise.all(collections.map((c) => c.deleteMany({})));
});

afterAll(async () => {
  await mongoose.disconnect();
  await server.stop();
});
