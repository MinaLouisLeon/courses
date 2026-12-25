# Course 09: Introduction to Backend: Node.js + Express

Four sessions that take ShopLite from a React app on a pretend API to a full-stack shop on its own REST API. Everything
is **TypeScript that Node.js runs directly** (type stripping, no build step), on Node.js 22.18+ (26 is the current LTS),
**Express 5**, **MongoDB** with **Mongoose 9**, and **zod** for every input. Tests use supertest and run in **both
Vitest and Jest** from the same files; the database tests start their own in-memory MongoDB. Every task checks itself:
`npm run task <folder>` type-checks it and runs its tests (Session 4's second task also runs the student's tests against
planted bugs). The course project is milestone 7 of **ShopLite**.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Introduction to Node.js and Express | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Middleware and Advanced Routing | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| 3 | Integrating with Databases | `session-03/instructor-guide.pdf` | `session-03/slides.pptx` | `session-03/code/` |
| 4 | Building a RESTful API with Express | `session-04/instructor-guide.pdf` | `session-04/slides.pptx` | `session-04/code/` |
| — | Course project: ShopLite milestone 7 | `project/README.md` | — | `project/starter/`, reference in `../shoplite/` (`api/`) |

Each session's source is `content.md`. Rebuild the PDFs and decks after editing:

```bash
npm run build -- 09-node
```

In each `code/` folder: `npm install`, then `npm run dev`, `npm test`, `npm run example <n>` and
`npm run task tasks/<name>`. Sessions 3 and 4 need MongoDB: a local install (Community Server and Compass; steps in
`session-03/code/README.md`) or a free Atlas cluster as the backup. Their examples fall back to an in-memory MongoDB, so
nobody is blocked, and the tests never touch a real database.

## Topics

**Session 1:** what Node.js is, its history, features and uses · installing Node.js (LTS, version managers), VS Code,
`.http` files · the architecture: V8, libuv, the event loop and its phases, microtasks, blocking and worker threads ·
modules, `fs/promises`, `path` · npm: `package.json`, scripts, dependencies, semver, lockfiles, `npx`, audit · a first
Express 5 server, ShopLite's products API · routing: methods, parameters, query strings, Express 5 path syntax,
`express.Router` · Homework one: a delivery-fee API

**Session 2:** what middleware is and the order it runs in · custom middleware (request ids, logging, API keys, timing)
· built-in middleware (`express.json`, `urlencoded`, `static`) and well-known packages (helmet, cors, morgan) ·
advanced routing: routers, nested routers, `router.param`, `app.route` · validating parameters, query strings and bodies
with zod · errors: Express 5's async handling, `HttpError`, one error handler, 404s, the `{ message, fields }` shape ·
Homework two: a nested reviews router

**Session 3:** databases and Node.js, documents vs tables, MongoDB's vocabulary and tools · connecting with Mongoose,
connection events, health checks, graceful shutdown, seeding · schemas, types, validators, indexes, virtuals,
methods, statics, `toJSON`, TypeScript · CRUD with filters, projections, sorting, pages, update operators, `lean`,
relationships (embed or reference), `populate`, aggregations · database errors mapped to 400/404/409/503, atomic updates,
race conditions, testing with mongodb-memory-server · Homework three: orders with stock taken atomically

**Session 4:** REST principles (resources, methods, safe and idempotent, status codes, headers, one error shape,
versioning) · structuring an API project in layers, configuration from the environment checked at start-up,
`createApp` vs `server` · ShopLite's routes: products, accounts, orders, messages; placing an order the server can trust
· authentication and authorization: argon2id, JWTs with jose, `authenticate`/`requireAuth`/`requireRole`, ownership,
where the client keeps the token · testing with supertest in Vitest and Jest (the three things Jest needs), OpenAPI 3.1
and Swagger UI · deploying to Render with MongoDB Atlas, the production checklist, health checks and graceful shutdown ·
Homework four: the course project

## Deprecated → Modern boxes

CommonJS `require()` → ES modules · `nodemon`, `ts-node`, `dotenv` and compiling first → `--watch`, type stripping and
`--env-file` · callback APIs → promises and `async`/`await` · Express 4 path patterns → Express 5's path syntax ·
`body-parser` → `express.json()` · Express 4 signatures removed in Express 5 · async wrappers (`express-async-errors`)
→ Express 5's built-in handling · Mongoose connection options → none · callbacks, `count()`, `remove()` → promises,
`countDocuments()`, `deleteOne()` · `new: true` and `validateSync()` → `returnDocument: "after"` and `await validate()`
· RPC-style URLs and "always 200" → REST · `jsonwebtoken` with weak secrets → `jose` with pinned algorithms · MD5,
SHA-1 and old bcrypt defaults → argon2id · Mocha + Chai + `done` → Vitest or Jest with an in-memory MongoDB · Heroku's
free tier and manual deploys → platform deploys from Git with health checks

## Requirements

Node.js 22.18 or newer (26 recommended), VS Code with the REST Client extension (or any `.http` client), MongoDB
Community Server and Compass (or an Atlas account), and a GitHub account for the deployment in Session 4.
