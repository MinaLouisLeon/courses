---
track: React Track
course: "Introduction to Backend: Node.js + Express"
courseShort: NE
courseNo: "09"
session: 4
title: Building a RESTful API with Express
subtitle: ShopLite's complete API, with accounts and JWTs, tests in Jest and Vitest, OpenAPI docs and a real deployment
glyph: "{n}"
version: "1.0"
objectives:
  - Apply REST's principles to an API's URLs, methods, status codes, headers and error bodies
  - Structure an API project in layers (config, models, services, middleware, routes, app, server) that can be tested
  - Implement ShopLite's resources (products, orders, accounts, messages) with validation, pages and atomic stock
  - Store passwords with argon2id, issue and verify JSON Web Tokens, and protect routes by sign-in, role and ownership
  - Test the API end to end with supertest in both Jest and Vitest, and document it with OpenAPI and Swagger UI
  - Deploy the API to a platform with MongoDB Atlas, environment variables, a health check and graceful shutdown
prerequisites:
  - "Sessions 1–3: Express, middleware, zod, the error handler, MongoDB and Mongoose"
  - "MongoDB running locally (or Atlas); a GitHub account for the deployment"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: `npm install`, `cp .env.example .env`, `npm run seed`, `npm run dev`, then http://localhost:4000/api/docs"
  - "`code/examples/`: six examples (`npm run example 01` to `06`)"
  - "`code/tasks/` and `code/solutions/`: the auth middleware; tests for a wishlist API, checked against planted bugs"
  - "`code/requests.http`, `code/render.yaml`, `code/docs/DEPLOYMENT.md`"
  - "Homework four: the course project in `09-node/project/`"
outline:
  - RESTful API Principles and Best Practices
  - Setting Up and Structuring Your API Project
  - Defining and Implementing RESTful Routes
  - Authentication and Authorization with JWT (JSON Web Tokens)
  - Testing and Documenting Your API
  - Deploying Your Node.js Application
flow:
  - "Resources and representations; methods and their guarantees; status codes; headers; errors; versioning; example 01"
  - "Layers and folders; config from the environment, checked at start; createApp vs server; example 05"
  - "Products, orders, accounts, messages: the route table; placing an order safely; pages and filters"
  - "Passwords with argon2id; JWTs with jose; authenticate, requireAuth, requireRole; examples 02–04; task 01"
  - "supertest; the same tests in Vitest and Jest; helpers; what to test; OpenAPI and Swagger UI; task 02"
  - "Atlas and Render; the production checklist; health check; graceful shutdown; example 06; homework four"
titleNotes: |
  The last session of the course puts it all together. ShopLite gets a complete API: customers create accounts and
  sign in, orders are placed with prices and stock from the database, admins manage the shop, everything is tested
  twice (Jest and Vitest), documented, and running on the internet by the end of the homework.
agendaNotes: |
  Six outline topics, from principles to production. The code is the finished API: walk through it rather than type it
  from scratch. Make sure everyone has a GitHub account before the deployment topic.
---

# Building a RESTful API with Express

Three sessions built the pieces: an Express server and routes, middleware and validation, and MongoDB. A shop needs
more than pieces. Customers need **accounts**, so their orders belong to them; the shop needs **admins** who can change
prices; the React app needs an API whose behaviour it can **rely on**; and none of it matters until it's **deployed**
somewhere the React app can reach.

Today ShopLite's API becomes complete. It follows **REST**'s conventions, so any developer can guess how it works; it
is **structured** in layers, so each part can be read and tested alone; it signs users in with **JSON Web Tokens**; it
is **tested** end to end (the same tests in Jest and in Vitest) and **documented** with OpenAPI; and it is
**deployed** to Render with MongoDB Atlas.

::: ar
بنينا في الجلسات الثلاث السابقة الأجزاء: خادم Express ومساراته، والـ middleware والتحقق من البيانات، وقاعدة MongoDB. لكن المتجر يحتاج إلى أكثر من ذلك: حسابات للعملاء حتى تكون طلباتهم لهم، ومسؤولين (admins) يغيّرون الأسعار، و API يمكن لتطبيق React أن يعتمد على سلوكه، ثم نشر الخادم على الإنترنت. اليوم تكتمل الـ API الخاصة بـ ShopLite: تتبع أعراف REST، ومقسّمة إلى طبقات، وتسجّل دخول المستخدمين عبر JSON Web Tokens، ومختبرة بالكامل في Jest و Vitest، وموثّقة بـ OpenAPI، ومنشورة على Render مع MongoDB Atlas.
:::

```slide
type: cards
title: "Today: from pieces to a product"
cards:
  - title: "REST"
    text: "URLs for things, methods for actions, status codes for outcomes."
    icon: "⇄"
  - title: "Structure"
    text: "Config, models, services, middleware, routes: one job each."
    icon: "▤"
    color: teal
  - title: "Accounts"
    text: "argon2id passwords, JWTs, roles and ownership."
    icon: "🔑"
  - title: "Tested, documented, live"
    text: "Jest and Vitest, OpenAPI, Render + Atlas."
    icon: "✓"
    color: teal
notes: |
  Open http://localhost:4000/api/docs now (npm run seed, npm run dev): this is where the session ends up.
```

```slide
type: section
title: REST Principles
subtitle: Resources, methods, status codes and errors that any developer can predict
```

## RESTful API Principles and Best Practices

### What REST is

**REST** (Representational State Transfer) is an architectural style described by Roy Fielding in 2000. It isn't a
library or a standard you install: it's a set of constraints that, followed, make an API work *with* HTTP instead of
against it.

| Constraint | In practice |
|---|---|
| Client–server | The React app and the API change independently |
| Stateless | Every request carries everything needed (the token); the server keeps no session between requests |
| Cacheable | Responses say whether they can be cached (`Cache-Control`, `ETag`) |
| Uniform interface | Resources identified by URLs, manipulated through representations (JSON), with standard methods |
| Layered system | Proxies, load balancers and CDNs can sit in between without the client knowing |

"RESTful" in everyday use means: **nouns in the URL, the verb in the method, the outcome in the status code.**

### Resources and representations

A **resource** is a thing the API exposes: a product, an order, a user. Its **URL** names it; its **representation** is
the JSON you send or receive.

| Good | Not REST |
|---|---|
| `GET /api/products` | `GET /api/getProducts` |
| `GET /api/products/lamp` | `GET /api/product?id=lamp&action=view` |
| `POST /api/orders` | `POST /api/createOrder` |
| `PATCH /api/orders/SL-1001/status` | `POST /api/orders/updateStatus` |
| `GET /api/orders/mine` | `GET /api/getMyOrders` |

Rules of thumb: plural nouns for collections; lower-case with hyphens; nest only one level for things that belong to
another (`/api/products/lamp/reviews`); filters, sorting and pages in the **query string**
(`/api/products?category=Audio&sort=price&page=2`), not in new URLs.

### Methods and their guarantees

| Method | Means | Safe | Idempotent | ShopLite |
|---|---|---|---|---|
| `GET` | Read | ✓ | ✓ | List, one product, my orders |
| `POST` | Create (or a process) | | | Register, sign in, place an order |
| `PUT` | Replace entirely | | ✓ | (wishlist item, task 02) |
| `PATCH` | Change some fields | | | Edit a product, an order's status |
| `DELETE` | Remove | | ✓ | Delete a product |

**Safe** means it changes nothing: browsers, crawlers and caches may call it freely. **Idempotent** means doing it twice
leaves the same state as once: a client may retry it after a network error. `POST` is neither, which is why placing an
order twice creates two orders (real shops add an `Idempotency-Key` header for that).

### Status codes

| Code | When | ShopLite example |
|---|---|---|
| 200 OK | Success with a body | `GET /api/products` |
| 201 Created | Something was created; add `Location` | `POST /api/orders` → `Location: /api/orders/SL-1001` |
| 204 No Content | Success without a body | `DELETE /api/products/lamp` |
| 400 Bad Request | The input is invalid | A missing governorate |
| 401 Unauthorized | Not signed in, or the token is bad | `GET /api/orders/mine` without a token |
| 403 Forbidden | Signed in, but not allowed | A customer deleting a product |
| 404 Not Found | No such resource (or none *you* may see) | Someone else's order |
| 409 Conflict | Clashes with the current state | Email taken; "Only 2 Hub left." |
| 415 Unsupported Media Type | Not JSON | A form post to a JSON API |
| 429 Too Many Requests | Rate limit | Ten wrong passwords |
| 500 Internal Server Error | A bug | Never on purpose |
| 503 Service Unavailable | A dependency is down | MongoDB unreachable |

The `401` vs `403` names are historical: 401 means "who are you?", 403 means "I know who you are, and no".

### Headers that matter

`Content-Type: application/json` on every JSON body; `Authorization: Bearer <token>` from the client; `Location` on
201; `X-Total-Count` with paged lists (and `exposedHeaders` in CORS so the browser can read it); `WWW-Authenticate` on
401; `RateLimit` and `Retry-After` on 429; `X-Request-Id` to find a request in the logs.

### One error shape

Every ShopLite error has the same body, so the React app handles them in one place:

```json
{ "message": "Check the form.", "fields": { "address.governorate": "Choose a governorate." } }
```

`message` is for people; `fields` maps form fields to messages (empty when it's not about a field). The standard
alternative is **RFC 9457 Problem Details** (`application/problem+json` with `type`, `title`, `status`, `detail`):
worth knowing, and easy to switch to because the format is produced in one error handler.

### Versioning and evolution

Add, don't break: new fields and new endpoints are safe; renaming or removing fields breaks existing clients. When a
break is unavoidable, version the URL (`/api/v2/orders`) and keep v1 running while clients move. ShopLite has one
client, so it stays at `/api`.

::: deprecated RPC-style URLs and "always 200" → resources, methods and real status codes
#### What it is
APIs with a verb in every URL (`/getProducts`, `/deleteProduct?id=7`), often all on `POST`, answering `200` with
`{ "success": false, "error": "…" }` when something failed. SOAP and many early JSON APIs worked this way.

#### Why it's deprecated
HTTP's tools can't help: caches don't know what's safe to cache, clients can't retry safely, monitoring sees a wall of
200s while users see errors, and `fetch` reports success for every failure. Every endpoint is a new convention to
learn.

#### What replaced it
REST's uniform interface: resources and standard methods, with the outcome in the status code and one error shape.
(For APIs that really are calls, gRPC and tRPC are modern, typed RPC; GraphQL is a different, single-endpoint model.)

#### When you'll still see it
Older company APIs, payment gateways and SMS providers in Egypt and elsewhere, and webhooks. Wrap them in a small
client module that turns their `success: false` into thrown errors.
:::

::: ar
REST أسلوب معماري وصفه Roy Fielding عام 2000، وليس مكتبة. قيوده: فصل العميل عن الخادم، وعدم حفظ الحالة بين الطلبات (stateless)، وقابلية التخزين المؤقت، وواجهة موحّدة، ونظام من طبقات. والقاعدة العملية: الأسماء في الرابط، والفعل في الـ method، والنتيجة في رمز الحالة. الموارد (resources) جمع بأسماء مثل ‎/api/products، والتصفية والترتيب والصفحات في الـ query string. GET آمن ومتكرر النتيجة (idempotent)، و PUT و DELETE متكرران، أما POST فليس كذلك ولهذا قد يتكرر الطلب. رموز الحالة: 200 و 201 مع Location و 204، و 400 للبيانات الخاطئة، و 401 لغير المسجل، و 403 للممنوع، و 404 و 409 للتعارض و 429 لتجاوز الحد و 503 لتعطل قاعدة البيانات. لكل الأخطاء شكل واحد ‎{ message, fields }‎، ونضيف حقولاً جديدة دون كسر القديمة، وعند الكسر نستخدم ‎/api/v2.
:::

```slide
type: compare
title: Nouns in the URL, verbs in the method
left:
  label: "RPC style"
  color: accent
  title: A verb per URL
  items:
    - "POST /api/getProducts"
    - "POST /api/deleteProduct?id=lamp"
    - "200 { success: false }"
right:
  label: "REST"
  color: teal
  title: Resources and methods
  items:
    - "GET /api/products?category=Audio"
    - "DELETE /api/products/lamp → 204"
    - "409 { message, fields }"
notes: |
  Ask the class to rewrite three RPC URLs from a real API they've used. Run npm run example 01 to see each status code.
```

```slide
type: diagram
title: Safe and idempotent
steps:
  - caption: "**Safe**: changes nothing. **Idempotent**: twice = once. Clients may retry idempotent requests."
    nodes:
      - { id: g, label: "GET: safe, idempotent", x: 0.4, y: 0.8, w: 3.6, h: 0.9, style: teal }
      - { id: p, label: "PUT, DELETE: idempotent", x: 4.4, y: 0.8, w: 3.8, h: 0.9, style: mist }
      - { id: o, label: "POST, PATCH: neither", x: 8.6, y: 0.8, w: 3.4, h: 0.9, style: accent }
      - { id: r, label: "Network error → retry?", x: 4.4, y: 2.4, w: 3.8, h: 0.9, style: mist }
    edges:
      - [g, r]
      - [p, r]
      - [o, r]
notes: |
  A retried POST /api/orders places two orders. Real payment APIs (Stripe, Paymob) accept an Idempotency-Key header so
  the server can recognise a retry.
```

```slide
type: cards
title: Status codes ShopLite uses
cards:
  - title: "2xx"
    text: "200 data · 201 created + Location · 204 nothing to send"
    icon: "✓"
    color: teal
  - title: "4xx: the client"
    text: "400 input · 401 who are you? · 403 no · 404 · 409 conflict · 429"
    icon: "!"
  - title: "5xx: the server"
    text: "500 a bug · 503 the database is down"
    icon: "✕"
  - title: "One error shape"
    text: "{ message, fields }, from one error handler"
    icon: "{}"
    color: teal
notes: |
  401 vs 403 is the classic confusion. Someone else's order answers 404, not 403: don't confirm that it exists.
```

```slide
type: section
title: Structuring the Project
subtitle: Layers with one job each, config checked at start, an app tests can build
```

## Setting Up and Structuring Your API Project

### Layers

Session 1's API was one file. ShopLite's is about thirty, each with one job, and the dependencies point one way:
routes use services and models; services use models; nothing imports a route.

```text
src/
  config.ts          the environment, checked once
  db.ts              connect, disconnect, isConnected
  models/            Mongoose schemas: Product, User, Order, Message
  services/          rules that aren't HTTP: passwords, tokens, placing an order
  middleware/        requestId, logger, validate, auth, errors
  routes/            one router per resource: auth, products, orders, messages
  lib/               pure functions shared with the React app: delivery, checkout, phone, money
  schemas.ts         zod schemas for every input
  docs/openapi.yaml  the API's documentation
  app.ts             createApp(config): middleware and routers, no listen
  server.ts          load config → connect → listen → shut down gracefully
  seed.ts            products and the first admin
test/                setup (in-memory MongoDB), helpers, tests
```

Two choices make the API testable. **`createApp(config)` builds the app without listening**, so tests make their own
with a test secret and no rate limit, and supertest calls it without a port. **Services don't know about HTTP**:
`placeOrder(input, user)` takes data and throws `HttpError`s, so the rules can be read and tested apart from routing.

Folders by **layer** (above) suit an API of this size. Large APIs often group by **feature** instead
(`orders/routes.ts`, `orders/service.ts`, `orders/model.ts`); the layers inside stay the same.

### Configuration from the environment

Everything that differs between your laptop and production comes from **environment variables** (the
"twelve-factor" rule): the port, the database address, the JWT secret, the allowed origins. `config.ts` reads them
**once**, with zod, and refuses to start if one is wrong:

```ts
const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//).default("mongodb://127.0.0.1:27017/shoplite"),
  JWT_SECRET: z.string().min(32, "must be at least 32 characters"),
  JWT_EXPIRES_IN: z.string().regex(/^\d+[smhd]$/).default("2h"),
  CORS_ORIGINS: z.string().default("http://localhost:5173").transform((s) => s.split(",").map((o) => o.trim())),
  TRUST_PROXY: z.coerce.number().int().min(0).default(0),
});
```

In development the values come from `.env` (`node --env-file-if-exists=.env`, built into Node.js; no `dotenv`
package). `.env` is in `.gitignore`; `.env.example` is committed with safe placeholders. The rest of the code receives a
typed `Config` object and never reads `process.env` itself.

### The app and the server

```ts
// app.ts: what the API does
export function createApp(config: Config, options = {}) {
  const app = express();
  app.set("trust proxy", config.TRUST_PROXY);
  app.use(requestId, logger(options.log), helmet(), cors({ origin: config.CORS_ORIGINS, exposedHeaders: [...] }));
  app.use(express.json({ limit: "100kb" }));
  app.get("/api/health", …);
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapi));
  app.use("/api", authenticate(tokens));          // every route below knows req.user, if anyone
  app.use("/api/auth", authRouter(tokens));
  app.use("/api/products", productsRouter());
  app.use("/api/orders", ordersRouter());
  app.use("/api/messages", messagesRouter());
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

// server.ts: how it runs
const config = loadConfig();
await connect(config.MONGODB_URI);
const server = createApp(config).listen(config.PORT);
process.on("SIGTERM", () => shutdown("SIGTERM"));
```

The order of `app.use` is the order requests flow through: ids and logs first, security headers and CORS, the body
parser, then routes, then "not found", then the error handler last.

### Scripts and tools

| Script | Runs |
|---|---|
| `npm run dev` | `node --watch --env-file-if-exists=.env src/server.ts`: restarts on save |
| `npm start` | `node src/server.ts`: production (the platform sets the variables) |
| `npm test` / `npm run test:jest` | The tests in Vitest / in Jest |
| `npm run check` | `tsc`: type checking only (Node runs the `.ts` files directly) |
| `npm run lint` | oxlint |
| `npm run seed` | Products and the admin account |

::: deprecated `dotenv`, `nodemon` and `ts-node` → `--env-file`, `--watch` and running TypeScript directly
#### What it is
Three packages almost every Node.js project installed: `dotenv` to load `.env`, `nodemon` to restart on changes, and
`ts-node` (or a `tsc` build step to `dist/`) to run TypeScript.

#### Why it's deprecated
Node.js does all three now: `--env-file` / `--env-file-if-exists` (Node 20.6+ / 22.9+), `--watch` (stable since 22),
and type stripping, which runs `.ts` files directly (on by default since 22.18 and 23.6). Fewer dependencies, faster
start, nothing to configure.

#### What replaced it
`node --watch --env-file-if-exists=.env src/server.ts` in development, `node src/server.ts` in production, `tsc` only
to type-check. Type stripping needs "erasable" TypeScript: no `enum`, no parameter properties, `import type` for types
(`erasableSyntaxOnly` in `tsconfig.json` enforces it).

#### When you'll still see it
In most existing projects and tutorials, and where code needs `enum`s or decorators (NestJS), which still need a
compiler such as `tsc`, `tsx` or SWC.
:::

::: ar
تتكون الـ API من طبقات لكل منها مهمة واحدة: config للإعدادات، و models لمخططات Mongoose، و services للقواعد التي لا علاقة لها بـ HTTP مثل كلمات المرور والتوكن وإنشاء الطلب، و middleware، و routes لكل مورد، ثم app.ts و server.ts. الدالة createApp(config) تبني التطبيق دون أن تستمع على منفذ، فتبني الاختبارات نسختها الخاصة. كل ما يختلف بين جهازك وبيئة الإنتاج يأتي من متغيرات البيئة، ويتحقق منها config.ts مرة واحدة عند التشغيل باستخدام zod، فيرفض البدء إذا كان السر أقصر من 32 حرفاً. ملف ‎.env لا يُرفع إلى Git، ونرفع ‎.env.example فقط. ويغنينا Node.js اليوم عن dotenv و nodemon و ts-node بالخيارات ‎--env-file و ‎--watch وتشغيل TypeScript مباشرة.
:::

```slide
type: diagram
title: Layers, one direction
steps:
  - caption: "A request flows **in**: middleware → router → service → model → MongoDB."
    nodes:
      - { id: mw, label: "middleware", x: 0.3, y: 1.3, w: 2.2, h: 0.9, style: mist }
      - { id: rt, label: "routes/orders.ts", x: 2.9, y: 1.3, w: 2.6, h: 0.9, style: accent }
      - { id: sv, label: "services/orders.ts", x: 5.9, y: 1.3, w: 2.8, h: 0.9, style: teal }
      - { id: md, label: "models/Order.ts", x: 9.1, y: 1.3, w: 2.6, h: 0.9, style: mist }
    edges:
      - [mw, rt]
      - [rt, sv]
      - [sv, md]
  - caption: "**config.ts** feeds **createApp()**; **server.ts** only connects, listens and shuts down."
    nodes:
      - { id: env, label: "environment / .env", x: 0.3, y: 1.3, w: 2.8, h: 0.9, style: mist }
      - { id: cfg, label: "loadConfig()", x: 3.5, y: 1.3, w: 2.3, h: 0.9, style: accent }
      - { id: app, label: "createApp(config)", x: 6.2, y: 0.6, w: 2.8, h: 0.9, style: teal }
      - { id: srv, label: "server.ts: listen", x: 9.4, y: 0.6, w: 2.6, h: 0.9, style: mist }
      - { id: tst, label: "tests: supertest", x: 9.4, y: 2.0, w: 2.6, h: 0.9, style: mist }
    edges:
      - [env, cfg]
      - [cfg, app]
      - [app, srv]
      - [app, tst]
notes: |
  Open src/ in the editor and follow POST /api/orders through the four files.
```

```slide
type: code
title: Configuration, checked once
lang: ts
file: src/config.ts
steps:
  - caption: "**One schema** for every variable, with defaults for development."
    code: |
      const schema = z.object({
        PORT: z.coerce.number().int().min(1).max(65535).default(4000),
        MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//).default("mongodb://127.0.0.1:27017/shoplite"),
        JWT_SECRET: z.string().min(32, "must be at least 32 characters"),
        CORS_ORIGINS: z.string().default("http://localhost:5173").transform(splitByComma),
        TRUST_PROXY: z.coerce.number().int().min(0).default(0),
      });
  - caption: "**Fail fast**: a clear message at start-up, not a mystery at the first sign-in."
    code: |
      export function loadConfig(env = process.env): Config {
        const result = schema.safeParse(env);
        if (!result.success) {
          const problems = result.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n");
          throw new Error(`Invalid environment variables:\n${problems}\nSee .env.example.`);
        }
        return result.data;
      }
  - caption: "**Development** reads .env; **production** gets real variables from the platform."
    lang: bash
    file: package.json scripts
    code: |
      node --watch --env-file-if-exists=.env src/server.ts   # npm run dev
      node src/server.ts                                     # npm start
notes: |
  Run npm run example 05: a missing secret, a bad port, development and production settings.
```

```slide
type: section
title: RESTful Routes
subtitle: ShopLite's resources, and placing an order the server can trust
```

## Defining and Implementing RESTful Routes

### ShopLite's API

| Method and path | Who | Answers |
|---|---|---|
| `POST /api/auth/register` | anyone | 201 `{ token, user }`; 409 email taken |
| `POST /api/auth/login` | anyone | 200 `{ token, user }`; 401; 429 |
| `GET /api/auth/me` | signed in | 200 the user |
| `GET /api/products?category&q&sort&page&limit` | anyone | 200 + `X-Total-Count` |
| `GET /api/products/:id`, `GET /api/categories` | anyone | 200; 404 |
| `POST /api/products`, `PATCH`/`DELETE /api/products/:id` | admin | 201 + `Location`; 200; 204 |
| `POST /api/orders` | anyone (linked to the account when signed in) | 201 + `Location`; 400; 409 |
| `GET /api/orders/mine` | signed in | 200, newest first |
| `GET /api/orders/:id` | the owner or an admin | 200; 404 otherwise |
| `GET /api/orders?status&page` | admin | 200 + `X-Total-Count` |
| `PATCH /api/orders/:id/status` | admin | 200 |
| `POST /api/messages` | anyone | 201 (the contact form) |
| `GET /api/health`, `/api/docs`, `/api/openapi.json` | anyone | health, Swagger UI, the spec |

The request and response bodies are exactly the ones the React app from Course 08 already uses (`OrderRequest`,
`Order`, the checkout's error messages), so milestone 7 replaces the mock API with this one without changing the
components.

### A router per resource

Each router validates first, then does one thing. Protection is middleware in the route's list, so it's visible
where the route is declared:

```ts
export function ordersRouter() {
  const router = Router();
  const admin = [requireAuth, requireRole("admin")];

  router.post("/", validate({ body: orderInput }), async (req, res) => {
    const order = await placeOrder(req.body, req.user);
    res.status(201).location(`/api/orders/${order.number}`).json(order);
  });

  router.get("/mine", requireAuth, async (req, res) => {
    res.json(await Order.find({ user: req.user!.id }).sort({ createdAt: -1 }));
  });

  router.get("/", ...admin, validate({ query: orderListQuery }), async (req, res) => { … });

  router.get("/:id", requireAuth, validate({ params: orderNumberParams }), async (req, res) => {
    const order = await Order.findOne({ number: req.params.id });
    const mine = order && req.user!.role !== "admin" ? String(order.user) === req.user!.id : true;
    if (!order || !mine) throw new HttpError(404, "We can't find that order.");
    res.json(order);
  });

  router.patch("/:id/status", ...admin, validate({ params: orderNumberParams, body: statusInput }), async (req, res) => { … });
  return router;
}
```

`/mine` is declared **before** `/:id`: Express matches in order, and `/mine` would otherwise be taken as an id (the
params schema `SL-\d{4,}` would also reject it).

### Placing an order: never trust the client

The React app sends **what** the customer wants; the server decides **what it costs**:

1. **Validate** the body with zod (the same messages as the checkout form): lines, customer, address, payment, coupon.
2. **Merge** duplicate lines and **load** the products from the database; an unknown id is a 400.
3. **Price** from the database, never from the request; work out the delivery and coupon with the shared `lib/`
   functions (`checkoutSummary`), so the server and the React summary agree to the pound.
4. **Rules**: at most 5 of each product; cash on delivery only up to 5,000 EGP (400 with a `payment` field error).
   Whatever the shop's rules are, they're enforced here, not only in the form.
5. **Take the stock atomically**, line by line (`findOneAndUpdate({ slug, stock: { $gte: qty } }, { $inc: … })`); if
   a line fails, give back what was taken and answer **409** `"Only 2 USB-C hub left."`.
6. **Number** the order from a counter (`SL-1001`, `SL-1002`…, with `$inc`), save it with **copies** of names and
   prices, and answer **201** with `Location`.

### Pages, filters and sorting

Lists take `page` and `limit` in the query string (validated, with a maximum `limit`), answer with the page's items,
and put the total in `X-Total-Count`. Filters are whitelisted fields (`category`, `status`, `q`), never the raw query
object: Session 3's NoSQL-injection rule. Sorting is a fixed set of names (`price`, `-price`, `newest`) mapped to
MongoDB sorts.

::: ar
لكل مورد router خاص به: ‎/api/auth للتسجيل والدخول، و ‎/api/products للمنتجات (التعديل للمسؤول فقط)، و ‎/api/orders للطلبات، و ‎/api/messages لنموذج التواصل. والأجسام هي نفسها التي يستخدمها تطبيق React من الكورس السابق، فلن نغيّر المكونات عند ربطه. نضع الحماية كـ middleware في قائمة المسار حتى تكون ظاهرة، ونعرّف ‎/mine قبل ‎/:id لأن Express يطابق بالترتيب. القاعدة الأهم عند إنشاء الطلب: لا نثق بالعميل. يرسل التطبيق ما يريده العميل فقط، والخادم يحدد السعر من قاعدة البيانات، ويطبق قواعد المتجر، ويخصم المخزون بعملية ذرية ويعيده إذا فشل سطر لاحق، ويرقّم الطلب من عدّاد، ثم يرد بـ 201 مع Location. وفي القوائم نستخدم page و limit و X-Total-Count، ونسمح بحقول تصفية محددة فقط.
:::

```slide
type: code
title: "A router: validate, protect, do one thing"
lang: ts
file: src/routes/orders.ts
steps:
  - caption: "**Create**: validated input → the service → 201 with Location."
    code: |
      router.post("/", validate({ body: orderInput }), async (req, res) => {
        const order = await placeOrder(req.body, req.user);   // req.user: undefined for guests
        res.status(201).location(`/api/orders/${order.number}`).json(order);
      });
  - caption: "**Protection is visible** in the route list: signed in, then the role."
    code: |
      const admin = [requireAuth, requireRole("admin")];

      router.get("/mine", requireAuth, async (req, res) => {
        res.json(await Order.find({ user: req.user!.id }).sort({ createdAt: -1 }));
      });
      router.patch("/:id/status", ...admin, validate({ params: orderNumberParams, body: statusInput }), updateStatus);
  - caption: "**Ownership**: someone else's order is a 404, not a 403."
    code: |
      router.get("/:id", requireAuth, validate({ params: orderNumberParams }), async (req, res) => {
        const order = await Order.findOne({ number: req.params.id });
        const mine = order && req.user!.role !== "admin" ? String(order.user) === req.user!.id : true;
        if (!order || !mine) throw new HttpError(404, "We can't find that order.");
        res.json(order);
      });
notes: |
  Why 404 for someone else's order? A 403 would confirm that order SL-1042 exists. Order numbers are guessable.
```

```slide
type: diagram
title: Placing an order the server can trust
steps:
  - caption: "The client says **what**; the server decides **how much** and **whether**."
    nodes:
      - { id: v, label: "1 validate (zod)", x: 0.2, y: 0.6, w: 2.7, h: 0.9, style: mist }
      - { id: l, label: "2 load products", x: 3.2, y: 0.6, w: 2.7, h: 0.9, style: mist }
      - { id: p, label: "3 price from DB", x: 6.2, y: 0.6, w: 2.7, h: 0.9, style: accent }
      - { id: r, label: "4 shop rules", x: 9.2, y: 0.6, w: 2.7, h: 0.9, style: mist }
      - { id: s, label: "5 stock: atomic $inc", x: 1.6, y: 2.3, w: 3.2, h: 0.9, style: teal }
      - { id: n, label: "6 number + save", x: 5.2, y: 2.3, w: 2.9, h: 0.9, style: mist }
      - { id: c, label: "201 + Location", x: 8.5, y: 2.3, w: 2.6, h: 0.9, style: teal }
    edges:
      - [v, l]
      - [l, p]
      - [p, r]
      - [r, s]
      - [s, n]
      - [n, c]
notes: |
  Ask: what would happen if step 3 used the price from the request? (Anyone with devtools buys a 9,000 EGP speaker for 1 EGP.)
```

```slide
type: section
title: Authentication with JWT
subtitle: Passwords with argon2id, tokens with jose, and middleware that decides who may do what
```

## Authentication and Authorization with JWT (JSON Web Tokens)

### Two questions

**Authentication** asks *who are you?* (prove it with a password, get a token). **Authorization** asks *may you do
this?* (a role, or owning the resource). They fail differently: **401** for the first, **403** (or 404) for the second.

### Storing passwords

Never store a password, and never a fast hash of one (MD5, SHA-256): a stolen table of fast hashes is cracked with
billions of guesses per second. Store a **slow, salted password hash**. ShopLite uses **argon2id**, the first choice in
OWASP's password-storage guidance, with OWASP's minimum settings (19 MiB of memory, 2 passes):

```ts
export const hashPassword = (password: string) =>
  argon2.hash(password, { type: argon2.argon2id, memoryCost: 19_456, timeCost: 2, parallelism: 1 });

export async function verifyPassword(hash: string, password: string) {
  try { return await argon2.verify(hash, password); } catch { return false; }
}
```

The hash string holds the algorithm, the settings and a random **salt**
(`$argon2id$v=19$m=19456,t=2,p=1$<salt>$<hash>`), so the same password gives a different hash every time and settings
can be raised later (`argon2.needsRehash`, re-hash at the next sign-in). In the User model the field is
`passwordHash` with `select: false`: queries leave it out unless they ask (`.select("+passwordHash")`), and `toJSON`
never sends it.

### Signing in without leaking

```ts
router.post("/login", limiter, validate({ body: loginInput }), async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select("+passwordHash");
  const ok = await verifyPassword(user?.passwordHash ?? (await dummyHash()), req.body.password);
  if (!user || !ok) throw new HttpError(401, "Wrong email or password.");
  res.json({ token: await tokens.sign({ id: String(user._id), role: user.role }), user });
});
```

Three details matter. **One message** for an unknown email and a wrong password, so the form can't be used to find
out who has an account. **The same work** in both cases (an unknown email still verifies against a dummy hash), so
the response time doesn't tell either. A **rate limit** (`express-rate-limit`, 10 attempts per 15 minutes per address)
makes guessing slow; behind a proxy it needs `trust proxy`, or every visitor shares the proxy's address.

### JSON Web Tokens

After sign-in the server gives the client a **token** to send with every request. A JWT is three base64url parts:

```text
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 . eyJyb2xlIjoiY3VzdG9tZXIiLCJzdWIiOiI2N2Fi…  . 3f9Kx…
header {"alg":"HS256","typ":"JWT"}     payload {"role":"customer","sub":"67ab…",      signature: HMAC-SHA256
                                               "iss":"shoplite-api","iat":…,"exp":…}   (header.payload, secret)
```

The payload is **readable by anyone** (it's base64, not encryption): put in only what every request needs (`sub` the
user's id, `role`), never a password, an email you'd rather not leak, or anything secret. The **signature** is what
matters: only someone with the secret can make one, so a client that edits `"role":"customer"` to `"admin"` gets a
token that fails verification. `exp` makes it **expire** (ShopLite: 2 hours), so a stolen token stops working soon.

```ts
// services/tokens.ts, with jose
sign: (user) => new SignJWT({ role: user.role })
  .setProtectedHeader({ alg: "HS256", typ: "JWT" })
  .setSubject(user.id).setIssuer("shoplite-api").setIssuedAt().setExpirationTime("2h")
  .sign(key),

verify: async (token) => {
  try {
    const { payload } = await jwtVerify(token, key, { issuer: "shoplite-api", algorithms: ["HS256"] });
    return { id: payload.sub, role: payload.role };
  } catch (error) {
    if (error instanceof errors.JOSEError) return null; // expired, forged, malformed
    throw error;
  }
},
```

Always pass `algorithms`: it rejects tokens that claim `"alg": "none"` or another algorithm (example 02 tries both).
HS256 uses one shared secret, so it must be long and random (`config.ts` requires 32+ characters); APIs whose tokens
are checked by other services use RS256 or EdDSA (a private key signs, a public key verifies).

### The middleware

```ts
export function authenticate(tokens: Tokens): RequestHandler {      // on every /api route
  return async (req, res, next) => {
    const header = req.get("Authorization");
    if (!header) return next();                                      // a guest
    const [scheme, token] = header.split(" ");
    const user = scheme === "Bearer" && token ? await tokens.verify(token) : null;
    if (!user) {
      res.set("WWW-Authenticate", 'Bearer error="invalid_token"');
      return next(new HttpError(401, "Your session has expired. Please sign in again."));
    }
    req.user = user;
    next();
  };
}

export const requireAuth: RequestHandler = (req, res, next) =>
  req.user ? next() : (res.set("WWW-Authenticate", "Bearer"), next(new HttpError(401, "Please sign in.")));

export const requireRole = (...roles: Role[]): RequestHandler => (req, _res, next) =>
  req.user && roles.includes(req.user.role) ? next() : next(new HttpError(403, "You don't have permission to do that."));
```

`authenticate` runs once for all routes and only **identifies**; `requireAuth` and `requireRole` **decide**, per route.
Ownership ("your own orders only") needs the resource, so it's checked in the route or with a small middleware such
as task 01's `requireOwnerOrRole`. A `declare global { namespace Express { interface Request { user?: TokenUser } } }`
gives `req.user` its type everywhere.

### Where the client keeps the token

| | For | Against |
|---|---|---|
| Memory + `localStorage` (ShopLite) | Simple; survives reloads; the API stays stateless; works for mobile apps | Any script on the page (an XSS bug) can read it: keep tokens short-lived and the site free of XSS |
| `HttpOnly` cookie | Scripts can't read it | The browser sends it automatically: needs CSRF protection, `SameSite`, and CORS with credentials |

Many production apps use a short-lived **access token** (minutes) plus a **refresh token** in an `HttpOnly` cookie that
gets new access tokens and can be revoked. A plain JWT can't be revoked before it expires; that's the price of not
looking anything up, and the reason for short lifetimes. Signing out in ShopLite means the React app forgets the token.

::: task Task 01: the auth middleware
In `tasks/01-auth/auth.ts`, write `authenticate(tokens)`, `requireAuth`, `requireRole(...roles)` and
`requireOwnerOrRole(ownerOf, ...roles)` (pass when `req.user.id === ownerOf(req)` or the user has one of the roles).
`npm run task tasks/01-auth` runs its 5 tests: guests, valid and broken tokens, other schemes, 401s with
`WWW-Authenticate`, 403s.
:::

::: solution
```ts
export function authenticate(tokens: Tokens): RequestHandler {
  return async (req, res, next) => {
    const header = req.get("Authorization");
    if (!header) return next();
    const [scheme, token] = header.split(" ");
    const user = scheme === "Bearer" && token ? await tokens.verify(token) : null;
    if (!user) {
      res.set("WWW-Authenticate", 'Bearer error="invalid_token"');
      return next(new HttpError(401, "Your session has expired. Please sign in again."));
    }
    req.user = user;
    next();
  };
}

export const requireAuth: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res.set("WWW-Authenticate", "Bearer");
    return next(new HttpError(401, "Please sign in."));
  }
  next();
};

const forbidden = () => new HttpError(403, "You don't have permission to do that.");

export const requireRole = (...roles: Role[]): RequestHandler => (req, _res, next) =>
  req.user && roles.includes(req.user.role) ? next() : next(forbidden());

export const requireOwnerOrRole = (ownerOf: (req: Request) => string, ...roles: Role[]): RequestHandler =>
  (req, _res, next) =>
    req.user && (req.user.id === ownerOf(req) || roles.includes(req.user.role)) ? next() : next(forbidden());
```

`"Bearer"` alone splits into `["Bearer"]`, so `token` is undefined and the request is a 401, not a crash. The test
`"Basic dXNlcjpwYXNz"` checks that other schemes are refused rather than treated as guests: a client that sent
credentials expects them to be used or rejected.
:::

::: deprecated `jsonwebtoken` with callbacks and weak secrets → `jose` with explicit algorithms
#### What it is
`jwt.sign(payload, "secret", cb)` and `jwt.verify(token, "secret", cb)` from the `jsonwebtoken` package, usually with
a short secret copied from a tutorial, no `algorithms` option and long-lived tokens (`expiresIn: "30d"`).

#### Why it's deprecated
Short secrets can be brute-forced offline from a single token. Not pinning algorithms caused real vulnerabilities
(`alg: none`, and RS256/HS256 confusion in older versions). `jsonwebtoken` is CommonJS, Node-only and callback-first.

#### What replaced it
`jose`: promises, ES modules, works in Node.js, browsers, Deno and edge runtimes, implements the whole JOSE family
(JWS, JWE, JWK). Pass `algorithms`, use a 32+ byte random secret (or key pairs), short expiry, and check `iss`/`aud`.

#### When you'll still see it
Most tutorials and many existing Express apps use `jsonwebtoken` (version 9 fixed the known issues). Reading it is
fine; check that `algorithms` is set and the secret comes from the environment.
:::

::: deprecated MD5, SHA-1 and plain `bcrypt` defaults → argon2id
#### What it is
Passwords stored as `md5(password)` or `sha256(password + salt)`; later, `bcrypt` with its default cost from a decade
ago.

#### Why it's deprecated
General hashes are designed to be fast, so GPUs try billions of guesses a second. bcrypt is still acceptable but
ignores input beyond 72 bytes and uses little memory, which GPUs and custom hardware exploit.

#### What replaced it
argon2id (winner of the Password Hashing Competition), memory-hard, with OWASP's settings; scrypt where argon2 isn't
available. Raise the settings over time and re-hash at sign-in.

#### When you'll still see it
bcrypt is everywhere and remains acceptable (cost 10+); keep it in existing systems and migrate on sign-in. MD5 or SHA
for passwords is a security bug to report.
:::

::: ar
المصادقة (authentication) تسأل من أنت؟ والتفويض (authorization) يسأل هل يُسمح لك؟ والأولى تفشل بـ 401 والثانية بـ 403 أو 404. لا نخزن كلمة المرور أبداً ولا تجزئة سريعة لها مثل MD5 أو SHA-256، بل تجزئة بطيئة مع salt عشوائي باستخدام argon2id بإعدادات OWASP، والحقل passwordHash مخفي بـ select: false. عند الدخول نرد برسالة واحدة للبريد غير الموجود ولكلمة المرور الخاطئة، وننفذ نفس العمل في الحالتين، ونحدّ عدد المحاولات. الـ JWT ثلاثة أجزاء: header و payload و signature. أي شخص يستطيع قراءة الـ payload، فلا نضع فيه أسراراً، لكن لا أحد يستطيع تغييره دون السر، وله وقت انتهاء exp. نستخدم مكتبة jose ونحدد algorithms دائماً. الـ middleware ‏authenticate يحدد المستخدم فقط، و requireAuth و requireRole يقرران لكل مسار، والملكية تُفحص في المسار. نخزن التوكن في localStorage مع مدة قصيرة، أو في cookie من نوع HttpOnly مع حماية CSRF.
:::

```slide
type: diagram
title: Sign in once, send the token every time
steps:
  - caption: "**Sign in**: the server checks the argon2id hash and signs a token."
    nodes:
      - { id: c, label: "React app", x: 0.3, y: 1.3, w: 2.4, h: 0.9, style: mist }
      - { id: l, label: "POST /auth/login", x: 3.1, y: 1.3, w: 2.8, h: 0.9, style: accent }
      - { id: h, label: "argon2.verify", x: 6.3, y: 1.3, w: 2.5, h: 0.9, style: mist }
      - { id: t, label: "{ token, user }", x: 9.2, y: 1.3, w: 2.6, h: 0.9, style: teal }
    edges:
      - [c, l]
      - [l, h]
      - [h, t]
  - caption: "**Every request**: Authorization: Bearer … → verified with the secret, no database lookup."
    nodes:
      - { id: c2, label: "fetch + Bearer token", x: 0.3, y: 1.3, w: 3.0, h: 0.9, style: mist }
      - { id: a, label: "authenticate", x: 3.7, y: 1.3, w: 2.4, h: 0.9, style: accent }
      - { id: r, label: "requireRole", x: 6.5, y: 1.3, w: 2.3, h: 0.9, style: mist }
      - { id: rt, label: "route: req.user", x: 9.2, y: 1.3, w: 2.6, h: 0.9, style: teal }
    edges:
      - [c2, a]
      - [a, r]
      - [r, rt]
notes: |
  Run npm run example 04: register, login, a wrong password, me without and with a token, a customer's 403, an admin's 200, a tampered token.
```

```slide
type: code
title: Passwords and tokens
lang: ts
file: src/services/passwords.ts
steps:
  - caption: "**argon2id** with OWASP's settings: salted, slow on purpose."
    code: |
      export const hashPassword = (password: string) =>
        argon2.hash(password, { type: argon2.argon2id, memoryCost: 19_456, timeCost: 2, parallelism: 1 });
      // → $argon2id$v=19$m=19456,t=2,p=1$<salt>$<hash>
  - caption: "**Sign** with jose: only the id and role, an issuer, a short expiry."
    file: src/services/tokens.ts
    code: |
      new SignJWT({ role: user.role })
        .setProtectedHeader({ alg: "HS256", typ: "JWT" })
        .setSubject(user.id).setIssuer("shoplite-api")
        .setIssuedAt().setExpirationTime("2h")
        .sign(key);
  - caption: "**Verify** with the algorithm pinned: forged, expired or alg:none → null → 401."
    file: src/services/tokens.ts
    code: |
      const { payload } = await jwtVerify(token, key, { issuer: "shoplite-api", algorithms: ["HS256"] });
      return { id: payload.sub, role: payload.role };
notes: |
  Run npm run example 02 and paste the token into jwt.io's debugger: everyone can read the payload.
  Then npm run example 03: the same password, two different hashes.
```

```slide
type: code
title: Who are you? May you?
lang: ts
file: src/middleware/auth.ts
steps:
  - caption: "**authenticate** identifies: no header = guest, a bad token = 401."
    code: |
      const header = req.get("Authorization");
      if (!header) return next();
      const [scheme, token] = header.split(" ");
      const user = scheme === "Bearer" && token ? await tokens.verify(token) : null;
      if (!user) return next(new HttpError(401, "Your session has expired. Please sign in again."));
      req.user = user;
  - caption: "**requireAuth** and **requireRole** decide, route by route."
    code: |
      router.get("/mine", requireAuth, listMine);                       // 401 for guests
      router.delete("/:id", requireAuth, requireRole("admin"), remove);  // 403 for customers
notes: |
  Ownership needs the order, so it's in the route (or task 01's requireOwnerOrRole).
```

```slide
type: lab
label: Task
title: "Task 01: the auth middleware"
goal: Identify users from their token and protect routes by sign-in, role and ownership.
tasks:
  - "Open `code/tasks/01-auth/auth.ts`"
  - "authenticate: guests, Bearer tokens, 401 + WWW-Authenticate"
  - "requireAuth: 401; requireRole: 403"
  - "requireOwnerOrRole(ownerOf, ...roles)"
  - "npm run task tasks/01-auth"
starter: code/tasks/01-auth/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  Watch for "Bearer" with no token and "Basic …": both must be 401. Solution in solutions/01-auth/.
```

```slide
type: section
title: Testing and Documenting
subtitle: supertest end to end, the same tests in Vitest and Jest, and OpenAPI with Swagger UI
```

## Testing and Documenting Your API

### What to test

API tests send real HTTP requests to the app and check the answers: status, body, headers, and what ended up in the
database. They test what the React app relies on, so refactors inside can't silently break it. For every route, test:

- the **happy path** and its exact shape (the React types depend on it);
- **validation** (400 with the right `fields`);
- **who may**: guest 401, wrong role 403, someone else's resource 404;
- **conflicts and rules**: duplicates, sold out, cash-on-delivery limits;
- **side effects**: the stock went down, the password was stored hashed, nothing leaked (`passwordHash`, `_id`).

Pure functions (`lib/checkout.ts`) get small unit tests; the API gets these end-to-end ones.

### supertest and the test setup

```ts
// test/setup.ts: runs before every test file, in Vitest AND in Jest
beforeAll(async () => {
  server = await MongoMemoryServer.create();        // a real MongoDB, in memory, per file
  await mongoose.connect(server.getUri());
});
afterEach(async () => {                             // every test starts empty
  await Promise.all((await mongoose.connection.db!.collections()).map((c) => c.deleteMany({})));
});
afterAll(async () => { await mongoose.disconnect(); await server.stop(); });

// test/helpers.ts
export const app = createApp(loadConfig({ NODE_ENV: "test", JWT_SECRET: "test-secret-…" }), { log: () => {}, authLimit: 1000 });
export const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });
```

```ts
it("customers see their own orders; others get a 404", async () => {
  const admin = await seed();
  const salma = await register("Salma", "salma@example.com");
  const omar = await register("Omar", "omar@example.com");
  const placed = await request(app).post("/api/orders").set(bearer(salma)).send(orderFor([{ id: "lamp", qty: 1 }]));

  expect((await request(app).get(`/api/orders/${placed.body.id}`).set(bearer(salma))).status).toBe(200);
  expect((await request(app).get(`/api/orders/${placed.body.id}`).set(bearer(omar))).status).toBe(404);
  expect((await request(app).get(`/api/orders/${placed.body.id}`).set(bearer(admin))).status).toBe(200);
  expect((await request(app).get("/api/orders/mine").set(bearer(omar))).body).toEqual([]);
});
```

`request(app)` starts the app on a temporary port for each request: no `listen`, no port clashes. Each file has its
own database, so files run in parallel safely.

### Vitest

Vitest needs almost nothing: it understands TypeScript and ES modules as they are.

```ts
// vitest.config.ts
export default defineConfig({
  test: { globals: true, setupFiles: ["test/setup.ts"], hookTimeout: 60_000 },
});
```

`npm test` runs once; `npm run test:watch` re-runs the affected tests on save. `globals: true` gives `describe`, `it`,
`expect` and the hooks without imports, the same globals Jest has, which is what lets one set of files run in both.

### Jest

Jest is the older, more widespread runner (React Native, many company codebases). It runs tests as **CommonJS** and
needs a compiler for TypeScript. ShopLite's setup:

```js
// jest.config.js
export default {
  testEnvironment: "node",
  setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
  transform: { "^.+\\.(m?[jt]s)$": "babel-jest" },          // babel.config.json: preset-env + preset-typescript
  transformIgnorePatterns: ["/node_modules/(?!(jose)/)"],   // jose is ESM-only: compile it too
  testTimeout: 30_000,
};
```

```bash
npm run test:jest     # node --experimental-vm-modules node_modules/jest/bin/jest.js
```

Three ShopLite-specific lessons, each a real error you'd otherwise meet:

1. **`import.meta`** doesn't exist in CommonJS. A tiny Babel plugin (`test/babel-import-meta.cjs`) replaces
   `import.meta.url` and `import.meta.main`.
2. **Top-level `await`** can't run in CommonJS. The code avoids it: `dummyHash()` is created on first use, and
   `seed.ts` runs with `if (import.meta.main) void main()`.
3. **MongoDB's driver 7 loads part of itself with `import()`**, which Jest only supports with Node's
   `--experimental-vm-modules` flag. Without it, connecting fails with a confusing handshake error and the test times
   out.

### Jest or Vitest?

| | Vitest | Jest |
|---|---|---|
| TypeScript, ESM | Built in | Via Babel or ts-jest; ESM is experimental |
| Config for ShopLite | 5 lines | Config + Babel + a plugin + a Node flag |
| Speed | Fast start, smart watch mode | Slower start, mature watch mode |
| API | Jest-compatible (`describe`, `it`, `expect`, `vi.fn`) | The original (`jest.fn`) |
| Ecosystem | Vite projects, newer libraries | Huge: React Native, older Next.js, most existing codebases |
| Choose it for | New projects, especially with Vite | Existing Jest codebases and tools that require it |

The tests are identical; switching runners is mostly configuration. ShopLite uses Vitest day to day (`npm test`)
and keeps Jest working (`npm run test:jest`, `npm run test:all`) because you'll meet both at work.

### Documenting with OpenAPI

**OpenAPI 3.1** is the standard description of an HTTP API: paths, methods, parameters, bodies, responses and
security, in YAML or JSON. ShopLite's is `src/docs/openapi.yaml`:

```yaml
paths:
  /orders:
    post:
      summary: Place an order
      security: [{}, { bearerAuth: [] }]       # guests or signed-in customers
      requestBody:
        content:
          application/json:
            schema: { $ref: "#/components/schemas/OrderRequest" }
      responses:
        "201": { description: The order, headers: { Location: { schema: { type: string } } }, content: … }
        "400": { $ref: "#/components/responses/Invalid" }
        "409": { $ref: "#/components/responses/Conflict" }
components:
  securitySchemes:
    bearerAuth: { type: http, scheme: bearer, bearerFormat: JWT }
```

The app serves it as `/api/openapi.json` and as **Swagger UI** at `/api/docs` (`swagger-ui-express`): every endpoint,
its shapes, and a *Try it out* button (*Authorize* takes a token). From the same file, tools generate client code,
mock servers and contract tests. A test checks the docs are served, so they can't silently disappear. Keeping the
YAML in step with the code is the cost; libraries such as `zod-openapi` generate it from the zod schemas instead.

::: task Task 02: tests that catch bugs
`tasks/02-api-tests/wishlist.ts` is a finished wishlist API (GET the list, PUT and DELETE a product, signed in only,
404 for unknown products, at most 50). Replace each `it.todo` in `wishlist.test.ts` with a real test.
`npm run task tasks/02-api-tests` runs your tests on the real code (they must pass), then on **6 mutants**: copies of
the code with one planted bug each (reversed order, duplicates, a shared list, unknown products accepted, the limit
off by one, a delete that removes nothing). Every mutant must make at least one test fail.
:::

::: solution
```ts
it("adds products in order, and doesn't add one twice", async () => {
  const me = await as("u1");
  await request(app).put("/api/wishlist/lamp").set(me);
  await request(app).put("/api/wishlist/hub").set(me);
  const again = await request(app).put("/api/wishlist/lamp").set(me);
  expect(again.status).toBe(200);
  expect(again.body).toEqual(["lamp", "hub"]);
  expect((await request(app).get("/api/wishlist").set(me)).body).toEqual(["lamp", "hub"]);
});

it("keeps each customer's list separate", async () => {
  await request(app).put("/api/wishlist/lamp").set(await as("u1"));
  expect((await request(app).get("/api/wishlist").set(await as("u2"))).body).toEqual([]);
});

it("removes a product: 204, and it's gone", async () => {
  const me = await as("u1");
  await request(app).put("/api/wishlist/lamp").set(me);
  await request(app).put("/api/wishlist/hub").set(me);
  expect((await request(app).delete("/api/wishlist/lamp").set(me)).status).toBe(204);
  expect((await request(app).get("/api/wishlist").set(me)).body).toEqual(["hub"]);
});

it("refuses more than 50 products with 409", async () => {
  await Wishlist.create({ user: "u1", products: Array.from({ length: MAX_ITEMS }, (_, i) => `p${i}`) });
  expect((await request(app).put("/api/wishlist/lamp").set(await as("u1"))).status).toBe(409);
  await Wishlist.updateOne({ user: "u1" }, { $pop: { products: 1 } });    // 49: one more is still allowed
  expect((await request(app).put("/api/wishlist/lamp").set(await as("u1"))).status).toBe(200);
});
```

Each mutant is caught by checking a **result**, not only a status: the delete mutant still answers 204, so only the
follow-up GET catches it; the off-by-one mutant needs the boundary (49 → allowed). Building 50 items directly in the
database keeps the test fast. The full file, with the empty-list and 404 tests, is in `solutions/02-api-tests/`.
:::

::: deprecated Mocha + Chai + `done` callbacks, and tests against a shared database → Vitest or Jest, async/await, an in-memory MongoDB
#### What it is
Express tutorials' classic stack: Mocha as the runner, Chai for `expect(…).to.equal`, Sinon for mocks,
`request(app).get(...).end((err, res) => { …; done(); })`, and tests that use the developer's own `test` database.

#### Why it's deprecated
Three libraries to configure instead of one; forgotten `done()` calls make tests hang or pass without checking
anything; shared databases make tests depend on each other and on whoever ran them last.

#### What replaced it
One runner with assertions and mocks built in (Vitest or Jest), `await request(app)…` in async tests, and a fresh
in-memory MongoDB per file (mongodb-memory-server), emptied after every test.

#### When you'll still see it
Mocha and Chai are still maintained and common in older Node.js projects; Node's own `node:test` runner is another
modern, dependency-free option.
:::

::: ar
اختبارات الـ API ترسل طلبات HTTP حقيقية إلى التطبيق وتفحص الرد: رمز الحالة والجسم والـ headers وما حُفظ في قاعدة البيانات. نختبر لكل مسار: الحالة الناجحة بشكلها الدقيق، والتحقق من البيانات، ومن يُسمح له (401 و 403 و 404)، والتعارضات والقواعد، والآثار الجانبية مثل نقص المخزون وتخزين كلمة المرور مجزأة. نستخدم supertest مع قاعدة MongoDB في الذاكرة لكل ملف. الملفات نفسها تعمل في Vitest الذي يفهم TypeScript و ES modules مباشرة، وفي Jest الذي يحتاج Babel وإضافة لـ import.meta وتجنب top-level await والخيار ‎--experimental-vm-modules بسبب الـ driver الخاص بـ MongoDB. Vitest أبسط وأسرع للمشروعات الجديدة، و Jest منتشر في المشروعات القائمة. ونوثق الـ API بملف OpenAPI 3.1 يعرضه Swagger UI على ‎/api/docs مع إمكانية التجربة.
:::

```slide
type: code
title: An end-to-end test
lang: ts
file: test/orders.test.ts
steps:
  - caption: "**Setup**: a real MongoDB in memory per file, emptied after every test."
    file: test/setup.ts
    code: |
      beforeAll(async () => {
        server = await MongoMemoryServer.create();
        await mongoose.connect(server.getUri());
      });
      afterEach(() => emptyEveryCollection());
  - caption: "**Arrange, act, assert**: supertest calls createApp() without a port."
    code: |
      const salma = await register("Salma", "salma@example.com");
      const omar = await register("Omar", "omar@example.com");
      const placed = await request(app).post("/api/orders").set(bearer(salma)).send(orderFor([{ id: "lamp", qty: 1 }]));

      expect((await request(app).get(`/api/orders/${placed.body.id}`).set(bearer(salma))).status).toBe(200);
      expect((await request(app).get(`/api/orders/${placed.body.id}`).set(bearer(omar))).status).toBe(404);
notes: |
  Run npm test and npm run test:jest side by side: same 18 tests, same results.
```

```slide
type: compare
title: Vitest and Jest, same tests
left:
  label: "Vitest"
  color: teal
  title: npm test
  items:
    - "TypeScript and ESM as they are"
    - "vitest.config.ts: globals, setupFiles"
    - "Fast start, watch mode by module graph"
right:
  label: "Jest"
  color: accent
  title: npm run test:jest
  items:
    - "Babel for TS; CommonJS: no import.meta, no top-level await"
    - "--experimental-vm-modules for MongoDB's driver"
    - "The most common runner in existing codebases"
notes: |
  The point isn't which is better: globals: true makes the files identical, and switching is configuration.
```

```slide
type: cards
title: Documentation that runs
cards:
  - title: "OpenAPI 3.1"
    text: "src/docs/openapi.yaml: paths, bodies, responses, bearerAuth."
    icon: "📄"
  - title: "Swagger UI"
    text: "/api/docs: every endpoint, Authorize, Try it out."
    icon: "▶"
    color: teal
  - title: "requests.http"
    text: "Every call, ready to send from the editor."
    icon: "⇄"
  - title: "Tested"
    text: "A test checks the docs are served."
    icon: "✓"
    color: teal
notes: |
  Open /api/docs, Authorize with an admin token from POST /auth/login, then PATCH a product.
```

```slide
type: lab
label: Task
title: "Task 02: tests that catch bugs"
goal: Write tests for a wishlist API good enough to catch 6 planted bugs.
tasks:
  - "Open `code/tasks/02-api-tests/wishlist.test.ts`"
  - "Replace each it.todo with a real test"
  - "Check results, not only status codes"
  - "Test the boundary: 49 and 50 items"
  - "npm run task tasks/02-api-tests"
starter: code/tasks/02-api-tests/
done:
  - "Your tests pass on the real code"
  - "All 6 mutants caught"
notes: |
  This is mutation testing by hand. The runner names each surviving mutant. Solution in solutions/02-api-tests/.
```

```slide
type: section
title: Deploying
subtitle: MongoDB Atlas, Render, environment variables, a health check and graceful shutdown
```

## Deploying Your Node.js Application

### What production needs

A deployed API is the same code with three things around it: a **host** that runs `npm start` and restarts it when
it crashes, a **database** it can reach, and its **settings** as environment variables. ShopLite uses:

| | Service | Why |
|---|---|---|
| Database | MongoDB Atlas (free M0 cluster) | Managed: backups, monitoring, no server to maintain |
| API | Render (free web service) | Deploys from GitHub on every push, HTTPS, logs, health checks |
| Alternatives | Railway, Fly.io, Koyeb; a VPS with Docker or PM2 + nginx | Same ideas: the platform runs `npm start` with your variables |

### Step by step

1. **Atlas**: create a free cluster, a database user with a generated password, allow access from anywhere
   (`0.0.0.0/0`: free hosts have no fixed address, so the password is the protection), and copy the
   `mongodb+srv://…/shoplite` connection string.
2. **GitHub**: push the code. `.env` stays out (`.gitignore`); `.env.example` and `render.yaml` go in.
3. **Render**: *New → Blueprint*, choose the repository. `render.yaml` describes the service: `npm ci`, `npm start`,
   Node 26, the health check, and which variables to ask for.
4. **Secrets**: paste `MONGODB_URI`, `CORS_ORIGINS` (the React site), `ADMIN_EMAIL`, `ADMIN_PASSWORD`; Render generates
   `JWT_SECRET`.
5. **Seed once** from Render's *Shell*: `npm run seed`. Then check `/api/health` and `/api/docs`.

```yaml
# render.yaml
services:
  - type: web
    name: shoplite-api
    runtime: node
    buildCommand: npm ci
    startCommand: npm start
    healthCheckPath: /api/health
    envVars:
      - { key: NODE_VERSION, value: "26" }
      - { key: NODE_ENV, value: production }
      - { key: TRUST_PROXY, value: "1" }
      - { key: JWT_SECRET, generateValue: true }
      - { key: MONGODB_URI, sync: false }
      - { key: CORS_ORIGINS, sync: false }
```

Every push to `main` deploys again: Render builds the new version, waits for its health check to answer 200, switches
traffic, then sends `SIGTERM` to the old one.

### The production checklist

| | Why |
|---|---|
| Listen on `PORT` | The platform chooses it |
| `NODE_ENV=production` | Libraries optimise; the error handler hides stack traces and internal messages |
| `trust proxy` = 1 | The platform's proxy is in front: without it `req.ip` is the proxy, and the rate limiter blocks everyone at once |
| Secrets only in the platform | Never in the repository, the image or the logs; rotating `JWT_SECRET` signs everybody out |
| CORS: your front end only | Not `*` for an API that takes tokens |
| `helmet()`, body limits, rate limits | Security headers, no 50 MB JSON bodies, slow guessing |
| `/api/health` checks the database | The platform sends traffic only to instances that can work |
| Graceful shutdown | Requests in flight finish during a deploy |
| Logs to stdout, with request ids | The platform collects them; an id ties an error report to its request |
| Config validated at start | A missing variable fails the deploy, not a customer's checkout |
| `npm ci` and a lockfile | The exact dependency versions you tested |

### Health checks and graceful shutdown

```ts
app.get("/api/health", (_req, res) => {
  const up = isConnected();
  res.status(up ? 200 : 503).json({ status: up ? "ok" : "degraded", db: up ? "up" : "down" });
});

async function shutdown(signal: string) {
  console.log(`${signal}: shutting down`);
  setTimeout(() => process.exit(1), 10_000).unref();   // never hang a deploy
  server.close(async () => {                           // stop accepting; wait for requests in flight
    await disconnect();
    process.exit(0);
  });
  server.closeIdleConnections();
}
process.on("SIGTERM", () => shutdown("SIGTERM"));      // the platform
process.on("SIGINT", () => shutdown("SIGINT"));        // Ctrl+C
process.on("unhandledRejection", (error) => { console.error(error); shutdown("unhandledRejection"); });
```

Example 06 sends `SIGTERM` in the middle of a slow request: the request still gets its answer, then the process
exits.

### Connecting the React app

Build the React app with the API's address (`VITE_API_URL=https://shoplite-api.onrender.com/api npm run build`) and
host its `dist/` as a static site (Render, Netlify, Vercel). Add that address to `CORS_ORIGINS`. In development, Vite's
proxy sends `/api` to `localhost:4000`, so no CORS is needed at all (milestone 7 sets this up).

::: deprecated Heroku's free tier, PM2 by hand and `git pull` on a server → platform deploys from Git, with health checks
#### What it is
Deploying by SSH-ing into a server, `git pull`, `npm install` and `pm2 restart`; or Heroku's free dynos, which most
Node.js tutorials until 2022 used.

#### Why it's deprecated
Heroku removed its free tier in November 2022. Manual deploys are unrepeatable (what exactly is running?), cause
downtime during restarts, and leave secrets in shell history.

#### What replaced it
Platforms that deploy every push from Git with zero-downtime switching on a health check (Render, Railway, Fly.io,
Koyeb), or containers (Course 11, Docker) on any host. Configuration as code (`render.yaml`, `fly.toml`, a
`Dockerfile`).

#### When you'll still see it
PM2 with nginx on a VPS is still common and reasonable for small companies, often with a CI pipeline doing the steps.
Heroku still exists as a paid platform.
:::

::: ar
النشر يحتاج إلى ثلاثة أشياء حول الكود: مضيف يشغّل npm start ويعيد تشغيله عند التعطل، وقاعدة بيانات يمكن الوصول إليها، والإعدادات كمتغيرات بيئة. نستخدم MongoDB Atlas المجانية، و Render الذي ينشر من GitHub مع كل push. الخطوات: إنشاء cluster ومستخدم وسلسلة الاتصال، ورفع الكود دون ‎.env، ثم Blueprint في Render يقرأ render.yaml، وإدخال الأسرار، ثم npm run seed مرة واحدة. وقائمة الإنتاج: الاستماع على PORT، و NODE_ENV=production، و trust proxy = 1 حتى يعمل الحد من المحاولات بشكل صحيح، والأسرار في المنصة فقط، و CORS لموقع الواجهة فقط، و helmet وحدود الحجم، ومسار ‎/api/health يفحص قاعدة البيانات، والإيقاف الهادئ (graceful shutdown) عند SIGTERM حتى تكتمل الطلبات الجارية، والسجلات على stdout. ثم نبني تطبيق React بعنوان الـ API ونضيف عنوانه إلى CORS_ORIGINS.
:::

```slide
type: diagram
title: From git push to live
steps:
  - caption: "**Push** → Render builds → the **health check** passes → traffic switches → the old one gets **SIGTERM**."
    nodes:
      - { id: g, label: "git push main", x: 0.2, y: 0.7, w: 2.4, h: 0.9, style: mist }
      - { id: b, label: "npm ci", x: 3.0, y: 0.7, w: 1.8, h: 0.9, style: mist }
      - { id: s, label: "npm start", x: 5.2, y: 0.7, w: 2.0, h: 0.9, style: accent }
      - { id: h, label: "GET /api/health → 200", x: 7.6, y: 0.7, w: 3.4, h: 0.9, style: teal }
      - { id: a, label: "MongoDB Atlas", x: 5.2, y: 2.4, w: 2.4, h: 0.9, style: mist }
      - { id: o, label: "old: SIGTERM → drain", x: 8.0, y: 2.4, w: 3.2, h: 0.9, style: mist }
    edges:
      - [g, b]
      - [b, s]
      - [s, h]
      - [s, a]
      - [h, o]
notes: |
  Deploy live if the room's network allows: it takes about three minutes. docs/DEPLOYMENT.md has every click.
```

```slide
type: cards
title: The production checklist
cards:
  - title: "Config"
    text: "PORT, NODE_ENV, secrets in the platform, checked at start."
    icon: "⚙"
  - title: "Behind a proxy"
    text: "trust proxy = 1, so req.ip and rate limits see real clients."
    icon: "⇆"
    color: teal
  - title: "Security"
    text: "helmet, CORS for your site only, body limits, rate limits."
    icon: "🛡"
  - title: "Operations"
    text: "/api/health, graceful SIGTERM, logs with request ids."
    icon: "♥"
    color: teal
notes: |
  Run npm run example 06: SIGTERM arrives mid-request, the request still finishes.
```

```slide
type: code
title: Health and graceful shutdown
lang: ts
file: src/server.ts
steps:
  - caption: "**Health**: 200 only when the database is up; the platform uses it."
    file: src/app.ts
    code: |
      app.get("/api/health", (_req, res) => {
        const up = isConnected();
        res.status(up ? 200 : 503).json({ status: up ? "ok" : "degraded", db: up ? "up" : "down" });
      });
  - caption: "**SIGTERM**: stop accepting, finish requests in flight, close the database, exit."
    code: |
      function shutdown(signal: string) {
        setTimeout(() => process.exit(1), 10_000).unref();
        server.close(async () => {
          await disconnect();
          process.exit(0);
        });
        server.closeIdleConnections();
      }
      process.on("SIGTERM", () => shutdown("SIGTERM"));
notes: |
  The 10-second timer is unref'd so it never keeps the process alive by itself.
```

```slide
type: lab
label: Homework
title: "Homework four: the course project"
goal: ShopLite's API, finished, tested in both runners, deployed, and used by the React app.
tasks:
  - "Open `09-node/project/` (brief, starter, rubric)"
  - "Finish the API: reviews, password change, admin order filters"
  - "Tests in Vitest and Jest; OpenAPI for every route"
  - "Connect the React app: sign-in, my orders, admin"
  - "Deploy: Atlas + Render; submit both links"
starter: 09-node/project/
done:
  - "npm run test:all passes"
  - "The deployed /api/health answers ok"
notes: |
  The ShopLite milestone 7 reference (shoplite/) is the finished version: hand it out after grading.
```

## Homework Four

Homework four is the **course project** (`09-node/project/`): ShopLite's API, finished and deployed, with the React app
from Course 08 using it. The brief, the starter and the rubric are in that folder; in short:

1. **Finish the API**, starting from this session's code: product **reviews** (`POST /api/products/:id/reviews`,
   signed in, one per customer per product, rating 1–5, with the product's average updated); **changing a password**
   (`PATCH /api/auth/password`, the current password required); and admin order **filters** (`status`, a date range,
   the customer's email).
2. **Test** every new route in **both** Vitest and Jest (`npm run test:all`), including who may and who may not, and
   **document** them in `openapi.yaml`.
3. **Connect the React app**: real sign-in and registration, the token kept in the store and `localStorage` and sent
   by RTK Query, a *My orders* page, and admin editing behind a protected route. Vite's proxy sends `/api` to the API
   in development.
4. **Deploy** the API to Render (or Railway) with MongoDB Atlas, and the React app as a static site; submit both
   links, with `/api/health` answering `ok`.

::: mistakes
- Verbs in URLs (`/api/createOrder`), everything on `POST`, or `200` with `{ success: false }` for failures.
- 401 and 403 swapped; a 403 that confirms someone else's order exists where a 404 should hide it.
- Trusting prices, totals or roles sent by the client.
- Reading `process.env` all over the code instead of one validated config; secrets in the repository.
- `app.listen` inside `app.ts`, so tests can't build their own app without a port.
- Passwords stored in plain text, with MD5/SHA, or sent back in a response (no `select: false`, no `toJSON`).
- Different messages for "unknown email" and "wrong password"; no rate limit on sign-in.
- Secrets or personal data in the JWT payload; a short secret; no `algorithms`; tokens that last for weeks.
- `requireRole` without `requireAuth` before it, or protection added inside the handler where it's easy to forget.
- `/:id` declared before `/mine`.
- Tests that only check the status code, share a database, or depend on each other's order.
- Jest without `--experimental-vm-modules` for MongoDB's driver 7, then hours spent on the "handshake" error.
- Deploying without `trust proxy` (the rate limiter blocks everyone), without a health check, or listening on a
  hard-coded port.
- `CORS` set to `*` "to make it work".
:::

::: discussion
1. ShopLite answers 404 for someone else's order. When is a 403 the better answer?
2. A customer is made admin. With 2-hour JWTs, when does it take effect? How would you make it immediate, and what
   would that cost?
3. `localStorage` or an `HttpOnly` cookie for ShopLite's token? What changes in the API for each?
4. Which ShopLite rules must the server enforce, and which can live only in the React app?
5. Your tests pass in Vitest and fail in Jest. What would you check first?
6. The API runs on two instances behind Render's load balancer. What in today's code still works, and what wouldn't if
   you'd used `express-session` with its default memory store?
:::

::: quiz
1. What do "nouns in the URL, verbs in the method" mean? Rewrite `POST /api/deleteProduct?id=lamp`.
2. What's the difference between a safe and an idempotent method? Which is `PUT`, and which is `POST`?
3. When do you answer 201, 204, 401, 403, 404, 409 and 429?
4. Why does a 201 include a `Location` header?
5. Where do filters, sorting and pages go in a REST URL?
6. Why does `createApp(config)` not call `listen`?
7. Why is configuration validated once at start-up, and what happens if `JWT_SECRET` is too short?
8. Why must the server work out an order's prices itself?
9. What's the difference between authentication and authorization?
10. Why are passwords hashed with argon2id rather than SHA-256?
11. What does the salt in a password hash prevent?
12. Why does sign-in give the same message, and do the same work, for an unknown email and a wrong password?
13. What are the three parts of a JWT, and which can anyone read?
14. What stops a customer from changing `"role":"customer"` to `"admin"` in their token?
15. Why pass `algorithms` when verifying a JWT?
16. What does `authenticate` do for a request without an `Authorization` header, and with a bad token?
17. Name two things an API test should check besides the status code.
18. What three things does Jest need to run ShopLite's tests that Vitest doesn't?
19. What is OpenAPI, and what does Swagger UI add?
20. Why does the deployed API need `trust proxy`, a health check and graceful shutdown?
:::

::: answers
1. The URL names a resource and the HTTP method says what to do with it: `DELETE /api/products/lamp`.
2. Safe changes nothing; idempotent means doing it twice leaves the same state as once. `PUT` is idempotent but not safe; `POST` is neither.
3. 201 created; 204 success with no body; 401 not signed in or bad token; 403 signed in but not allowed; 404 not found (or not yours); 409 conflicts with the current state (duplicate, sold out); 429 too many requests.
4. It tells the client the URL of the resource it just created.
5. In the query string: `/api/products?category=Audio&sort=price&page=2`.
6. So tests (and other tools) can build their own app with their own config, and supertest can call it without a port.
7. To fail fast with a clear message instead of failing later on the first request; `loadConfig` throws "JWT_SECRET: must be at least 32 characters" and the server doesn't start.
8. Anything from the client can be changed; prices, totals and stock must come from the database and the shop's rules.
9. Authentication establishes who you are (sign-in, token); authorization decides what you may do (role, ownership).
10. SHA-256 is fast, so attackers try billions of guesses a second; argon2id is slow and memory-hard by design.
11. Precomputed lookup (rainbow) tables, and two users with the same password having the same hash.
12. So the form can't be used to discover which emails have accounts, by its message or by its timing.
13. Header, payload, signature; the header and payload are only base64url, so anyone can read them.
14. The signature: it's computed with the server's secret, so the edited token fails `jwtVerify`.
15. To refuse tokens that claim `alg: none` or a different algorithm than the server uses.
16. Without a header it calls `next()` (a guest, `req.user` undefined); with a bad token it answers 401 with `WWW-Authenticate`.
17. Any two of: the body's exact shape, the validation `fields`, headers (`Location`, `X-Total-Count`), what's in the database afterwards, that nothing secret leaked.
18. Babel (TypeScript and ESM → CommonJS, including a plugin for `import.meta`), code without top-level await, and `--experimental-vm-modules` for MongoDB's driver.
19. A standard, machine-readable description of an HTTP API; Swagger UI turns it into interactive documentation where you can try each endpoint.
20. `trust proxy` so `req.ip` and rate limits see real clients behind the platform's proxy; the health check so traffic only reaches working instances; graceful shutdown so deploys don't cut off requests in flight.
:::

```slide
type: quiz
question: "A signed-in customer calls DELETE /api/products/lamp. The right answer?"
options:
  - "401"
  - "404"
  - "403"
  - "204"
answer: 2
explain: "We know who they are (not 401), and customers may not delete products: 403."
```

```slide
type: quiz
question: "Anyone can decode a JWT's payload. So what stops forged admin tokens?"
options:
  - "The payload is encrypted"
  - "The signature, made with the server's secret"
  - "The token's expiry"
  - "HTTPS"
answer: 1
explain: "Changing the payload breaks the signature; only the secret's holder can sign a new one."
```

```slide
type: quiz
question: "On Render, every user suddenly gets 429 after a few sign-ins. Most likely cause?"
options:
  - "The JWT secret is too short"
  - "trust proxy isn't set: everyone shares the proxy's IP"
  - "MongoDB Atlas is down"
  - "CORS is misconfigured"
answer: 1
explain: "Without trust proxy, req.ip is the platform's proxy, so the limiter counts all users as one."
```

```slide
type: quiz
question: "The delete mutant answers 204 but removes nothing. Which test catches it?"
options:
  - "expect(status).toBe(204)"
  - "A test that a guest gets 401"
  - "A type check"
  - "A GET afterwards that checks the product is gone"
answer: 3
explain: "Check results, not only status codes."
```

```slide
type: recap
items:
  - "REST: resources, methods, status codes, one error shape"
  - "Layers: config → createApp → routes → services → models"
  - "The server prices orders and takes stock atomically"
  - "argon2id passwords; short-lived JWTs with jose; authenticate, requireAuth, requireRole"
  - "supertest end to end, the same tests in Vitest and Jest; OpenAPI + Swagger UI"
  - "Atlas + Render: env vars, trust proxy, health check, graceful shutdown"
notes: |
  This ends the Node.js course. Next course: code style, patterns and best practices, starting from this codebase.
```
