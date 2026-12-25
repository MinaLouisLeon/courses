// Runs before every test file, in Vitest AND in Jest (both have these hooks as globals).
// A private in-memory MongoDB per file; every test starts with empty collections.
// In Docker (docker compose --profile test run --rm api-test), TEST_MONGODB_URI points at the stack's MongoDB
// instead, and each test file gets its own database, dropped at the end.
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let server: MongoMemoryServer | undefined;
const external = process.env.TEST_MONGODB_URI;

beforeAll(async () => {
  if (external) {
    await mongoose.connect(external, { dbName: `test_${process.pid}_${Math.random().toString(36).slice(2, 8)}` });
  } else {
    server = await MongoMemoryServer.create();
    await mongoose.connect(server.getUri());
  }
});

afterEach(async () => {
  const collections = await mongoose.connection.db!.collections();
  await Promise.all(collections.map((c) => c.deleteMany({})));
});

afterAll(async () => {
  if (external) await mongoose.connection.db!.dropDatabase();
  await mongoose.disconnect();
  await server?.stop();
});
