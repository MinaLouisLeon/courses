// Task 01: your first API. Make the tests in app.test.ts pass:  npm run task tasks/01-hello-api
import express from "express";

export const app = express();

// TODO 1: GET /api/hello → { message: "Hello, ShopLite!" }

// TODO 2: GET /api/hello/:name → { message: "Hello, <name>!" }

// TODO 3: both routes: ?lang=ar answers "أهلاً، <name>!" (hint: one small function that builds the message)

// TODO 4: GET /api/time → { now: <the current time as an ISO string> }

// TODO 5: anything else → status 404 and { message: "Cannot <METHOD> <path>" }
