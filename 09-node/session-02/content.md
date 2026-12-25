---
track: React Track
course: "Introduction to Backend: Node.js + Express"
courseShort: NE
courseNo: "09"
session: 2
title: Middleware and Advanced Routing
subtitle: The functions every request passes through, routers, validated input, and errors that become JSON
glyph: "{n}"
version: "1.0"
objectives:
  - Explain how a request travels through Express's middleware chain, and what next() does
  - Write custom middleware and middleware factories that add data, change responses, guard routes or log
  - Use Express's built-in middleware (json, urlencoded, static, Router) and the common packages (helmet, cors, morgan)
  - Organise an API with routers, mounting, nested routers, router.param and versioned paths
  - Read route parameters and query strings safely, validating and converting them with zod
  - Handle every error in one place, with a JSON format the React app can show, in Express 5
prerequisites:
  - "Session 1: Express apps, routes, status codes, supertest"
  - "TypeScript: types, unions, generics at a reading level"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: `npm install`, then `npm run dev` for the API on port 4000; `X-Api-Key: dev-admin-key` to change products"
  - "`code/examples/`: six examples (`npm run example 01` to `06`) and `requests.http`"
  - "`code/tasks/` and `code/solutions/`: custom middleware; error handling"
  - "`code/assignments/homework-two/`: product reviews"
outline:
  - Understanding Middleware in Express
  - Creating and Using Custom Middleware
  - Built-in Middleware Functions
  - Advanced Routing Techniques
  - Route Parameters and Query Strings
  - Handling Errors in Express
flow:
  - "The chain: app.use, next(), order, ending early; example 01"
  - "Your own middleware and factories; example 02; task 01"
  - "express.json, urlencoded, static; helmet, cors, morgan; example 03"
  - "Routers, mounting, router.param, nested routers, versions; example 04"
  - "Params and query strings validated with zod; example 05"
  - "Express 5 errors, HttpError, the error handler; example 06; task 02; homework two"
titleNotes: |
  Session 1's API answered requests; today it gets the plumbing every real API has: an id and a log line for every
  request, security headers, CORS for the React app, validated input, and one place where every error becomes the
  same JSON. All of it is middleware.
agendaNotes: |
  The first three topics are about middleware: what it is, writing it, the built-in ones. The last three use it:
  routers, validated params and query strings, and error handling.
---

# Middleware and Advanced Routing

Session 1 ended with routes that each did everything themselves: read the query, check it, find the product, answer,
and handle "not found". Real APIs need much more on **every** request: an id to trace it, a log line, security
headers, permission for the React app on another port to call it, a size limit on bodies, authentication, and a
consistent error format. Writing that in every route would be endless repetition.

**Middleware** solves it. It's the core idea of Express: a request passes through a chain of small functions, each
doing one job, before (and after) the route. By the end of this session ShopLite's API (`code/src/`) has request ids,
logging, helmet, CORS, static files, a products router with filters, sorting and pages, admin-only changes, zod
validation, and one error handler.

::: ar
في الجلسة الأولى كان كل مسار يفعل كل شيء بنفسه. الـ API الحقيقية تحتاج في كل طلب إلى معرّف وسطر في السجل ورؤوس أمان وإذن CORS لتطبيق React وحد لحجم الطلب ومصادقة وصيغة موحدة للأخطاء. الحل هو الـ middleware: سلسلة من الدوال الصغيرة يمر بها الطلب قبل المسار، وكل دالة تقوم بمهمة واحدة. في نهاية الجلسة تصبح واجهة ShopLite تحتوي على كل ذلك مع router للمنتجات وتحقق zod ومعالج أخطاء واحد.
:::

```slide
type: section
title: Understanding Middleware
subtitle: The chain every request passes through
```

## Understanding Middleware in Express

### A function with three parameters

A middleware is a function `(req, res, next) => …`. It can:

1. **read or change the request** (`req.id = …`, parse the body into `req.body`),
2. **change the response** before the route runs (`res.set("X-Request-Id", …)`),
3. **end the request** by sending a response itself (a 401, a 429, a cached answer), or
4. **call `next()`** to pass the request to the next function in the chain.

A route handler is just the last middleware in the chain: it usually sends the response and doesn't call `next`.

```ts
app.use((req, _res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // pass it on: without next() or a response, the request hangs until the client gives up
});
```

### The order is the order you add them

Express keeps one list of middleware and routes, in the order of the `app.use()` and `app.get()` calls, and walks
it from the top for every request:

```text
request → requestId → logger → helmet → cors → express.json → static → /api/products router → notFound → errorHandler
```

That's why ShopLite's `app.ts` reads like a recipe: things every request needs first, the routes in the middle, the
404 and the error handler last. Put `express.json()` *after* a route and that route's `req.body` is `undefined`;
put the 404 handler first and nothing else is ever reached.

### Three places to add middleware

| Where | Runs for | Example |
|---|---|---|
| `app.use(fn)` | every request | logging, security headers, body parsing |
| `app.use("/api", fn)` | paths starting with `/api` (`/api`, `/api/x`, not `/apix`) | CORS only for the API |
| `app.get("/path", fn1, fn2, handler)` | one route | `requireApiKey`, `validate(schema)` |

Middleware for one route can be listed one by one or in an array: `app.post("/api/products", [admin,
validate({ body })], create)`. Routers (topic 4) have their own `router.use()` too.

### Ending early, skipping ahead

- **Sending a response ends the chain.** A guard that answers `401` without calling `next()` protects everything after
  it.
- **`next("route")`** skips the rest of the current route's handlers and tries the next route with a matching path.
- **`next(error)`** (any argument except `"route"` and `"router"`) jumps straight to the **error-handling middleware**
  (topic 6), skipping every ordinary middleware in between.

### Before and after the route

A middleware runs *before* the route, but it can still act *after* the response, by listening for the response's
`"finish"` event. That's how loggers know the final status and how long the request took:

```ts
app.use((req, res, next) => {
  const start = performance.now();
  res.on("finish", () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Math.round(performance.now() - start)} ms`));
  next();
});
```

`req.originalUrl` is the full URL; inside a router, `req.url` and `req.path` are relative to where the router is
mounted. `res.locals` is an object for passing data between middleware during one request.

::: ar
الـ middleware دالة تأخذ req و res و next، ويمكنها قراءة الطلب أو تعديله، أو تعديل الاستجابة، أو إنهاء الطلب بإرسال رد، أو استدعاء next لتمرير الطلب إلى الدالة التالية. يمر الطلب على الدوال بترتيب إضافتها: ما يحتاجه كل طلب أولاً، ثم المسارات، ثم معالج 404 ومعالج الأخطاء في النهاية. نضيفها لكل الطلبات بـ app.use، أو لمسار يبدأ بجزء معين، أو لمسار واحد فقط. استدعاء next(error) يقفز مباشرة إلى معالج الأخطاء. ويمكن للـ middleware أن يعمل بعد الاستجابة عبر حدث finish، وهكذا تعمل أدوات التسجيل (logging).
:::

```slide
type: diagram
title: The middleware chain
steps:
  - caption: "**Every request** walks the list from the top, in the order you added it."
    nodes:
      - { id: r, label: "request", x: 0.2, y: 1.4, w: 1.6, h: 0.9, style: mist }
      - { id: id, label: "requestId", x: 2.2, y: 1.4, w: 1.9, h: 0.9, style: accent }
      - { id: log, label: "logger", x: 4.5, y: 1.4, w: 1.6, h: 0.9, style: accent }
      - { id: json, label: "express.json", x: 6.5, y: 1.4, w: 2.1, h: 0.9, style: accent }
      - { id: route, label: "/api/products router", x: 9.0, y: 1.4, w: 3.2, h: 0.9, style: teal }
    edges:
      - [r, id]
      - [id, log]
      - [log, json]
      - [json, route]
  - caption: "**next()** passes it on; **a response** ends it; **next(error)** jumps to the error handler."
    nodes:
      - { id: g, label: "requireApiKey", x: 0.4, y: 0.6, w: 2.6, h: 0.9, style: accent }
      - { id: ok, label: "next() → the route", x: 4.0, y: 0.6, w: 3.0, h: 0.9, style: teal }
      - { id: no, label: "401, chain ends", x: 4.0, y: 1.9, w: 3.0, h: 0.9, style: mist }
      - { id: err, label: "next(error) → errorHandler", x: 8.0, y: 1.25, w: 4.0, h: 0.9, style: mist }
    edges:
      - [g, ok]
      - [g, no]
      - [ok, err]
notes: |
  Run example 01 and watch the numbered lines in the terminal for each URL.
```

```slide
type: code
title: Three places to add middleware
lang: ts
file: examples/01-middleware-chain.ts
steps:
  - caption: "**app.use(fn)**: every request. Call **next()** or answer."
    code: |
      app.use((req, _res, next) => {
        console.log(`1. app.use: ${req.method} ${req.url}`);
        next(); // without it the request hangs
      });
  - caption: "**app.use(\"/api\", fn)**: paths under /api."
    code: |
      app.use("/api", (_req, res, next) => {
        res.set("X-Powered-By-ShopLite", "yes");
        next();
      });
  - caption: "**Per route**: a guard that can end the chain."
    code: |
      const onlyLocal: RequestHandler = (req, res, next) => {
        if (!isLocal(req.ip)) return void res.status(403).json({ message: "Only from this computer" });
        next();
      };
      app.get("/admin", onlyLocal, (_req, res) => res.send("Welcome, admin"));
notes: |
  Ask: what happens if onlyLocal forgets the return? (It answers 403 and then calls next: two responses.)
```

```slide
type: section
title: Creating Custom Middleware
subtitle: Small functions, one job each
```

## Creating and Using Custom Middleware

Most middleware falls into a few families. ShopLite's API has one of each.

### Add something to the request: a request id

```ts
// src/middleware/requestId.ts
declare global {
  namespace Express {
    interface Request {
      id: string; // TypeScript now knows req.id exists (declaration merging)
    }
  }
}

export const requestId: RequestHandler = (req, res, next) => {
  const incoming = req.get("X-Request-Id");
  req.id = incoming && /^[\w-]{1,64}$/.test(incoming) ? incoming : randomUUID();
  res.set("X-Request-Id", req.id);
  next();
};
```

The id goes into every log line and every 500 response, so when a customer says "checkout failed", support can find
the exact request in the logs. A proxy or load balancer may already have given the request an id; keep it if it's
well-formed (never trust header values blindly).

### Act after the response: a logger

```ts
// src/middleware/logger.ts: a factory, so tests can collect the lines instead of printing them
export function logger(write = (l: LogLine) => console.log(`${l.method} ${l.url} ${l.status} ${l.ms}ms [${l.id}]`)): RequestHandler {
  return (req, res, next) => {
    const start = performance.now();
    res.on("finish", () => write({ id: req.id, method: req.method, url: req.originalUrl, status: res.statusCode, ms: Math.round(performance.now() - start) }));
    next();
  };
}
```

### Guard a route: an API key

```ts
// src/middleware/apiKey.ts: only staff may change products (until Session 4's accounts)
export function requireApiKey(key = process.env.ADMIN_API_KEY ?? "dev-admin-key"): RequestHandler {
  return (req, _res, next) => {
    const sent = req.get("X-Api-Key");
    if (!sent || !same(sent, key)) return next(new HttpError(401, "Send a valid X-Api-Key header to change products."));
    next();
  };
}
```

`same()` compares with `crypto.timingSafeEqual`, which takes the same time whether the first or the last character is
wrong, so an attacker can't guess the key one character at a time by measuring.

### Check the request: validation

`validate({ params, query, body })` (topic 5) parses each part with a zod schema and passes the error on if it fails.
One middleware, used by every route that takes input.

### Middleware factories

`logger(write)`, `requireApiKey(key)`, `validate(schemas)` and `rateLimit({ max, windowMs })` (example 02) are
**factories**: functions that take options and *return* a middleware. Express's own `express.json({ limit })`,
`express.static(dir)`, `cors({ origin })` and `helmet()` are factories too. A factory makes middleware configurable
and testable: the test passes its own options (a fake log function, a known key).

### Good middleware

- Does **one** job, and is named for it.
- Always ends one way: `next()`, `next(error)`, or a response, never none and never two.
- Is quick: it runs on *every* request it's attached to.
- Adds to `req` or `res.locals` with clear names, and declares the type (`declare global`).
- Is tested on a tiny app: `express().use(mw).get("/x", …)` and supertest (task 01 does exactly that).

::: task Task 01: custom middleware
In `tasks/01-middleware/middleware.ts`, write three middleware for ShopLite: `requestTimer(report)` (an
`X-Response-Time` header and a report when the response finishes), `requireJson` (415 for bodies that aren't JSON)
and `maintenance({ on, retryAfter })` (503 with `Retry-After`, except for the health check).
`npm run task tasks/01-middleware` runs its 4 tests.
:::

::: solution
```ts
export function requestTimer(report: Report): RequestHandler {
  return (req, res, next) => {
    const start = performance.now();
    const writeHead = res.writeHead; // the last moment headers can still be set
    res.writeHead = function (this: typeof res, ...args: Parameters<typeof writeHead>) {
      res.setHeader("X-Response-Time", `${(performance.now() - start).toFixed(1)}ms`);
      return writeHead.apply(this, args);
    } as typeof writeHead;
    res.on("finish", () => report(req.method, req.originalUrl, res.statusCode));
    next();
  };
}

const hasBody = (h: IncomingHttpHeaders) => h["transfer-encoding"] !== undefined || Number(h["content-length"] ?? 0) > 0;

export const requireJson: RequestHandler = (req, res, next) => {
  if (hasBody(req.headers) && !req.is("application/json"))
    return void res.status(415).json({ message: "Send JSON (Content-Type: application/json)." });
  next();
};

export function maintenance({ on, retryAfter = 300 }: { on: boolean; retryAfter?: number }): RequestHandler {
  return (req, res, next) => {
    if (!on || (req.method === "GET" && req.path === "/api/health")) return next();
    res.set("Retry-After", String(retryAfter)).status(503).json({ message: "ShopLite is down for maintenance. Please try again soon." });
  };
}
```

A header can't be added in `"finish"`: by then the headers have been sent. Wrapping `writeHead` (what
`response-time` and `on-headers` packages do) sets it at the last possible moment. The health check stays up during
maintenance so the hosting platform doesn't think the server is dead and restart it.
:::

::: ar
معظم الـ middleware ينتمي إلى عائلات قليلة: ما يضيف شيئاً إلى الطلب مثل معرّف الطلب (request id) الذي يظهر في السجلات وفي ردود الخطأ، وما يعمل بعد الاستجابة مثل أداة التسجيل (logger)، وما يحرس المسار مثل التحقق من مفتاح API بمقارنة آمنة زمنياً، وما يتحقق من المدخلات. الدوال المصنِّعة (factories) تأخذ خيارات وتعيد middleware، فتجعلها قابلة للإعداد والاختبار. الـ middleware الجيد يقوم بمهمة واحدة، وينتهي دائماً بطريقة واحدة فقط، وسريع، ويُختبر على تطبيق صغير باستخدام supertest.
:::

```slide
type: code
title: ShopLite's own middleware
lang: ts
file: src/middleware/
steps:
  - caption: "**Add to the request**: an id for logs and error reports."
    file: src/middleware/requestId.ts
    code: |
      export const requestId: RequestHandler = (req, res, next) => {
        const incoming = req.get("X-Request-Id");
        req.id = incoming && /^[\w-]{1,64}$/.test(incoming) ? incoming : randomUUID();
        res.set("X-Request-Id", req.id);
        next();
      };
  - caption: "**After the response**: a factory, so tests can collect the lines."
    file: src/middleware/logger.ts
    code: |
      export function logger(write = printLine): RequestHandler {
        return (req, res, next) => {
          const start = performance.now();
          res.on("finish", () =>
            write({ id: req.id, method: req.method, url: req.originalUrl, status: res.statusCode, ms: Math.round(performance.now() - start) }));
          next();
        };
      }
  - caption: "**Guard** the routes that change products."
    file: src/middleware/apiKey.ts
    code: |
      export function requireApiKey(key = process.env.ADMIN_API_KEY ?? "dev-admin-key"): RequestHandler {
        return (req, _res, next) => {
          const sent = req.get("X-Api-Key");
          if (!sent || !same(sent, key)) return next(new HttpError(401, "Send a valid X-Api-Key header to change products."));
          next();
        };
      }
notes: |
  Each file is one job. declare global { namespace Express … } tells TypeScript about req.id.
```

```slide
type: cards
title: Good middleware
cards:
  - title: "One job"
    text: "Named for it: requestId, logger, requireApiKey."
    icon: "1"
  - title: "Ends one way"
    text: "next(), next(error) or a response. Never none, never two."
    icon: "→"
    color: teal
  - title: "A factory for options"
    text: "rateLimit({ max }), logger(write): configurable and testable."
    icon: "⚙"
  - title: "Tested alone"
    text: "express().use(mw) + supertest."
    icon: "✓"
    color: teal
notes: |
  Example 02 has a rate limiter in 20 lines. In production, use express-rate-limit (with a shared store).
```

```slide
type: lab
label: Task
title: "Task 01: custom middleware"
goal: A response timer, a JSON guard and a maintenance switch.
tasks:
  - "Open `code/tasks/01-middleware/middleware.ts`"
  - "requestTimer: X-Response-Time, then report on finish"
  - "requireJson: 415 for non-JSON bodies"
  - "maintenance: 503 + Retry-After, except GET /api/health"
  - "npm run task tasks/01-middleware"
starter: code/tasks/01-middleware/
done:
  - "Type check passes and all 4 tests pass"
notes: |
  The trap: setting the header in "finish" (too late). Solution in solutions/01-middleware/.
```

```slide
type: section
title: Built-in Middleware Functions
subtitle: Express's own, and the packages every API uses
```

## Built-in Middleware Functions

### Express's own

| Middleware | Does | Notes |
|---|---|---|
| `express.json({ limit })` | Parses `application/json` bodies into `req.body` | Default limit 100 kB; bigger bodies → 413. Bad JSON → an error with `type: "entity.parse.failed"` |
| `express.urlencoded({ extended })` | Parses HTML form posts (`application/x-www-form-urlencoded`) | `extended: false` (Express 5's default) uses Node's simple parser |
| `express.text()`, `express.raw()` | Text or a `Buffer` body | For webhooks whose signature must be checked on the exact bytes (Paymob, Stripe) |
| `express.static(dir, options)` | Serves files from a folder | `maxAge` for caching; files that don't exist fall through to the next middleware |
| `express.Router()` | A mini app with its own middleware and routes | Topic 4 |

A body parser only acts when the request's `Content-Type` matches, so several can be used together. In Express 5,
`req.body` is `undefined` (not `{}`) when no parser ran, which is why Session 1 wrote `req.body?.text`.

```ts
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public", { maxAge: "1h" })); // /images/products/lamp-400.jpg
```

`express.static` takes a path relative to the **working directory** (where you ran `npm run dev`). To make it work
from anywhere, use `path.join(import.meta.dirname, "..", "public")`.

### The packages almost every API adds

| Package | What it's for |
|---|---|
| **helmet** | Sets security headers: no MIME sniffing (`X-Content-Type-Options`), no framing, a strict Content-Security-Policy, HSTS, and removes `X-Powered-By: Express` |
| **cors** | Lets web pages from other origins call the API. ShopLite's React app runs on `localhost:5173` and the API on `4000`: different origins, so the browser asks first (a "preflight" `OPTIONS` request) and only shows the response if the API allows it |
| **morgan** or **pino-http** | Request logging. morgan prints readable lines; pino-http writes JSON that log services can search |
| **express-rate-limit** | Limits requests per client (sign-in, sign-up, password reset) |
| **compression** | gzip or Brotli for large responses (often done by the proxy or host instead) |
| **cookie-parser** | Reads cookies into `req.cookies` (Session 4, for refresh tokens) |

### CORS in practice

```ts
app.use(cors({
  origin: ["http://localhost:5173", "https://shoplite.example"], // which sites may call the API
  exposedHeaders: ["X-Total-Count", "X-Request-Id"],             // headers the page's JavaScript may read
  credentials: false,                                            // true only when the browser must send cookies
}));
```

CORS is enforced by **browsers**, to protect users. It's not a security wall for the API: curl, Postman and other
servers ignore it entirely. `origin: "*"` is fine for a truly public, read-only API, but never together with
credentials.

::: deprecated The `body-parser` package → `express.json()` and `express.urlencoded()`
#### What it is
Express 4.0 (2014) removed its built-in body parsing, so every app installed **body-parser** and wrote
`app.use(bodyParser.json())`. Tutorials from that era still show it.

#### Why it's deprecated
Express 4.16 (2017) put the same parsers back as `express.json()`, `express.urlencoded()`, `express.text()` and
`express.raw()`. A separate package, import and version are no longer needed. (body-parser is still what runs
underneath; it's just no longer something you install.)

#### What replaced it
`app.use(express.json({ limit: "100kb" }))`. Express 5 also changed a few defaults: `urlencoded`'s `extended` is
`false`, and `req.body` is `undefined` when no parser ran.

#### When you'll still see it
In older code and blog posts: `import bodyParser from "body-parser"`. You can replace it line for line.
:::

::: ar
يوفر Express دوال middleware جاهزة: express.json لقراءة الطلبات بصيغة JSON مع حد للحجم، و express.urlencoded لنماذج HTML، و express.text و express.raw لحالات مثل التحقق من توقيع webhooks، و express.static لتقديم الملفات، و express.Router. ومن الحزم التي تضيفها كل API تقريباً: helmet لرؤوس الأمان، و cors للسماح لتطبيق React على منفذ آخر باستدعاء الـ API، و morgan أو pino-http للتسجيل، و express-rate-limit لتحديد عدد الطلبات. الـ CORS يفرضه المتصفح لحماية المستخدم وليس جداراً أمنياً للـ API. لم نعد نحتاج حزمة body-parser.
:::

```slide
type: code
title: Built-in and popular middleware
lang: ts
file: src/app.ts
steps:
  - caption: "**Every request**: id, log, security headers, CORS, JSON up to 100 kB."
    code: |
      app.use(requestId);
      app.use(logger(options.log));
      app.use(helmet());
      app.use(cors({ origin: ["http://localhost:5173"], exposedHeaders: ["X-Total-Count", "X-Request-Id"] }));
      app.use(express.json({ limit: "100kb" }));
  - caption: "**Files** from public/; then the **API**; then **404** and **errors**."
    code: |
      app.use(express.static("public", { maxAge: "1h" }));

      app.get("/api/health", health);
      app.use("/api/products", productsRouter(store));
      app.get("/api/categories", categories);

      app.use(notFound);
      app.use(errorHandler);
notes: |
  Read it top to bottom with the class: this IS the order every request follows.
```

```slide
type: compare
title: "CORS: who it protects"
left:
  label: "What it does"
  color: teal
  title: The browser asks first
  items:
    - "React on :5173 calls the API on :4000"
    - "Preflight OPTIONS, then the real request"
    - "Shown only if the API allows the origin"
right:
  label: "What it doesn't"
  color: accent
  title: Not an API firewall
  items:
    - "curl, Postman, servers ignore it"
    - "Still need auth for private data"
    - "Never origin: \"*\" with credentials"
notes: |
  Open the React shop with the API's CORS origin removed: the browser console shows the CORS error, curl still works.
```

```slide
type: section
title: Advanced Routing Techniques
subtitle: Routers, mounting, nesting and versions
```

## Advanced Routing Techniques

### A router per resource

`express.Router()` creates a mini app: middleware and routes that know nothing about where they'll be mounted. Each
resource gets its own file, and `app.ts` mounts them:

```ts
// src/routes/products.ts
export function productsRouter(store: Store) {
  const router = Router();
  router.get("/", validate({ query: productQuery }), list);          // GET    /api/products
  router.get("/:id", validate({ params: idParams }), getOne);         // GET    /api/products/lamp
  const admin = requireApiKey();
  router.post("/", admin, validate({ body: productInput }), create);  // POST   /api/products
  router.patch("/:id", admin, validate({ params: idParams, body: productPatch }), update);
  router.delete("/:id", admin, validate({ params: idParams }), remove);
  return router;
}

// src/app.ts
app.use("/api/products", productsRouter(store));
```

The router is a **function that receives its dependencies** (the store now, the database later). Tests can then build
it with test data, and nothing is a hidden global.

### `router.route()` and `router.param()`

```ts
router.route("/:id").get(getOne).patch(update).delete(remove); // one path, several methods

// Runs once per request, before any route in this router whose path has :id
router.param("id", (req, res, next, id) => {
  const product = products.find((p) => p.id === id);
  if (!product) return void res.status(404).json({ message: `No product "${id}"` });
  res.locals.product = product;
  next();
});
```

### Nested routers

Reviews belong to a product: `/api/products/lamp/reviews`. A nested router needs `mergeParams: true` to see the
parent's `:id`:

```ts
const reviewsRouter = Router({ mergeParams: true });
reviewsRouter.get("/", (req, res) => res.json(reviewsFor(req.params.id)));
productsRouter.use("/:id/reviews", reviewsRouter);
```

Keep nesting shallow: one level (`/products/:id/reviews`) reads well; three levels doesn't. A review also gets its
own address for changes (`/api/reviews/7`).

### Versions

When an API's responses must change in a way that breaks existing apps (a field renamed, a list wrapped in an
object), publish the new format under a new path and keep the old one running for a while:

```ts
app.use("/api/v1", v1Router);
app.use("/api/v2", v2Router);
```

ShopLite stays on one version during the course; Session 4 discusses when versioning is worth it.

### Matching details

| Behaviour | Default | Change with |
|---|---|---|
| Case: `/API/Products` matches `/api/products` | case-insensitive | `Router({ caseSensitive: true })` |
| Trailing slash: `/api/products/` matches | not strict | `Router({ strict: true })` |
| Paths are matched in order | first match wins | put fixed paths (`/featured`) before `/:id` |
| `app.use("/api", …)` | matches `/api` and anything below it | |

::: deprecated Express 4 signatures removed in Express 5 (`req.param()`, `res.send(status)`, `res.json(obj, status)`, `app.del()`)
#### What it is
Express 4 had shortcuts that guessed what you meant: `req.param("id")` looked in params, then body, then query;
`res.send(404)` used the number as a status; `res.json(obj, 201)` and `res.redirect(url, 301)` took the status in
either position; `app.del()` was an alias for `delete`.

#### Why it's deprecated
They were ambiguous (`req.param` could read an id from the query string when you expected the path, a classic
security bug), and most had been deprecated since Express 4. Express 5 removed them.

#### What replaced it
Say exactly where data comes from: `req.params.id`, `req.query.q`, `req.body.name`. Set the status explicitly:
`res.status(201).json(obj)`, `res.redirect(301, url)`, `res.sendStatus(404)`. Use `app.delete()`.

#### When you'll still see it
In Express 4 codebases. The Express team's codemods (`npx @expressjs/codemod upgrade`) rewrite most of them.
:::

::: ar
الـ Router تطبيق مصغّر له middleware ومسارات خاصة به، ويُركّب (mount) على مسار في app.ts، ونجعل لكل مورد ملفه الخاص. نكتب الـ router كدالة تستقبل ما يعتمد عليه (المخزن الآن وقاعدة البيانات لاحقاً) حتى يسهل اختباره. يجمع router.route عدة طرق لمسار واحد، ويعمل router.param مرة واحدة قبل كل مسار يحتوي على المعامل. الـ router المتداخل مثل المراجعات تحت المنتج يحتاج mergeParams ليرى ‎:id الخاص بالأب، ويفضل ألا يزيد التداخل عن مستوى واحد. ننشر الإصدارات الجديدة غير المتوافقة تحت ‎/api/v2 ونبقي القديمة لفترة. أزال Express 5 الاختصارات الغامضة مثل req.param.
:::

```slide
type: code
title: A router per resource
lang: ts
file: src/routes/products.ts
steps:
  - caption: "**A function** that receives its dependencies and returns a router."
    code: |
      export function productsRouter(store: Store) {
        const router = Router();
        router.get("/", validate({ query: productQuery }), list);
        router.get("/:id", validate({ params: idParams }), getOne);
        return router;
      }
  - caption: "**Route-level middleware**: only changes need the key."
    code: |
      const admin = requireApiKey();
      router.post("/", admin, validate({ body: productInput }), create);
      router.patch("/:id", admin, validate({ params: idParams, body: productPatch }), update);
      router.delete("/:id", admin, validate({ params: idParams }), remove);
  - caption: "**Mount** it in app.ts."
    file: src/app.ts
    code: |
      app.use("/api/products", productsRouter(store));
notes: |
  Inside the router, paths are relative: "/" is /api/products. req.originalUrl still has the full path.
```

```slide
type: code
title: Nesting, param handlers and versions
lang: ts
file: examples/04-routers.ts
steps:
  - caption: "**router.param**: load the product once, for every :id route."
    code: |
      productsRouter.param("id", (req, res, next, id: string) => {
        const product = products.find((p) => p.id === id);
        if (!product) return void res.status(404).json({ message: `No product "${id}"` });
        res.locals.product = product;
        next();
      });
  - caption: "**Nested**: mergeParams to see the parent's :id."
    code: |
      const reviewsRouter = Router({ mergeParams: true });
      reviewsRouter.get("/", (req, res) => res.json(reviews[req.params.id] ?? []));
      productsRouter.use("/:id/reviews", reviewsRouter);
  - caption: "**Versions**: mount routers under /api/v1, /api/v2."
    code: |
      app.use("/api/v1", v1);
      app.use("/api", v1); // the current version
notes: |
  Try /api/v1/products/sofa/reviews: router.param answers 404 before the reviews router runs.
```

```slide
type: section
title: Route Parameters and Query Strings
subtitle: Strings in, checked data out
```

## Route Parameters and Query Strings

### What really arrives

Everything in a URL is text. Run example 05 and open `/raw/7?tag=a&tag=b&page=2`:

```json
{ "params": { "id": "7" }, "query": { "tag": ["a", "b"], "page": "2" } }
```

- Parameters are **strings**, and always present (or the route wouldn't match).
- Query values are **strings**, **missing**, or **arrays** when repeated (`?tag=a&tag=b`). A careless
  `req.query.page.toUpperCase()` crashes with an array, and `Number(req.query.page)` silently gives `NaN` for `"two"`.
- In Express 5, `req.query` is a read-only getter: you can't assign a cleaned version back to it.

### Validate with a schema

**zod** describes what's allowed, converts strings to numbers, fills in defaults, and explains every problem:

```ts
// src/schemas.ts
export const productQuery = z.object({
  q: z.string().trim().max(100).optional(),
  category: z.string().trim().optional(),
  minPrice: z.coerce.number().int().min(0).optional(),        // "900" → 900; "cheap" → an issue
  maxPrice: z.coerce.number().int().min(0).optional(),
  inStock: z.enum(["true", "false"]).transform((v) => v === "true").optional(),
  sort: z.enum(["featured", "price", "-price", "name"]).default("featured"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),  // never let a client ask for a million rows
}).refine((q) => q.minPrice === undefined || q.maxPrice === undefined || q.minPrice <= q.maxPrice,
  { message: "minPrice can't be more than maxPrice", path: ["minPrice"] });

export type ProductQuery = z.infer<typeof productQuery>;      // the TypeScript type, for free
```

The `validate` middleware runs the schemas before the route. Valid data replaces the raw strings (the query goes in
`res.locals.query`, because `req.query` is read-only); invalid data throws a `ZodError`, and the error handler
answers 400 with one message per field:

```ts
export function validate(schemas: { params?: z.ZodType; query?: z.ZodType; body?: z.ZodType }): RequestHandler {
  return (req, res, next) => {
    if (schemas.params) req.params = schemas.params.parse(req.params) as typeof req.params;
    if (schemas.query) res.locals.query = schemas.query.parse(req.query);
    if (schemas.body) req.body = schemas.body.parse(req.body);
    next();
  };
}
```

```http
GET /api/products?maxPrice=cheap&sort=random&limit=500

400 { "message": "Please check the highlighted fields.",
      "fields": { "maxPrice": "Invalid input: expected number, received NaN",
                  "sort": "Invalid option: expected one of …", "limit": "Too big: expected number to be <=50" } }
```

### Parameters: shape first, then existence

`/api/products/Lamp!` isn't a valid id, so it's a **400**; `/api/products/sofa` is a valid id that doesn't exist, so
it's a **404**. Validating the shape first also protects the database from strange values (Session 3: a malformed
MongoDB id).

### Lists: filtering, sorting, pages

| Concern | ShopLite's convention |
|---|---|
| Filter | `?category=audio&minPrice=500&maxPrice=1500&inStock=true&q=usb` |
| Sort | `?sort=price` (low to high), `?sort=-price` (high to low), `?sort=name` |
| Pages | `?page=2&limit=20`, at most 50 |
| Totals | The body stays a plain list (what the React shop reads); the total is in the `X-Total-Count` header, exposed through CORS |

Session 4 discusses the alternatives (an envelope `{ data, page, total }`, cursors for very long lists).

::: tip
zod validates bodies the same way (`productInput`, `productPatch` in `src/schemas.ts`). `.strict()` on the PATCH
schema rejects unknown fields, so a typo like `{ "prise": 400 }` is a 400 instead of being silently ignored. And the
schemas are reused: Session 4 generates the API documentation from them.
:::

::: ar
كل ما في عنوان URL نص: المعاملات نصوص موجودة دائماً، وقيم الاستعلام نصوص أو غائبة أو مصفوفات عند التكرار، و req.query للقراءة فقط في Express 5. نصف ما هو مسموح بمخطط zod الذي يحوّل النصوص إلى أرقام ويملأ القيم الافتراضية ويشرح كل مشكلة، ويستخرج نوع TypeScript تلقائياً. يطبق middleware التحقق المخططات قبل المسار، والبيانات غير الصالحة تصبح 400 مع رسالة لكل حقل. نتحقق من شكل المعامل أولاً (400) ثم من وجوده (404). في القوائم نستخدم معاملات للتصفية والترتيب والصفحات مع حد أقصى، ونرسل العدد الكلي في رأس X-Total-Count.
:::

```slide
type: code
title: Validated query strings
lang: ts
file: src/schemas.ts
steps:
  - caption: "**What arrives**: strings, missing, or arrays."
    lang: text
    file: GET /raw/7?tag=a&tag=b&page=2
    code: |
      { "params": { "id": "7" },
        "query":  { "tag": ["a", "b"], "page": "2" } }
  - caption: "**A schema**: coerce, limits, defaults, and a type for free."
    code: |
      export const productQuery = z.object({
        category: z.string().trim().optional(),
        maxPrice: z.coerce.number().int().min(0).optional(),
        sort: z.enum(["featured", "price", "-price", "name"]).default("featured"),
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(50).default(20),
      });
      export type ProductQuery = z.infer<typeof productQuery>;
  - caption: "**validate()** runs it before the route; the route gets clean data."
    file: src/routes/products.ts
    code: |
      router.get("/", validate({ query: productQuery }), (_req, res) => {
        const query = res.locals.query as ProductQuery; // numbers, defaults filled in
        const { items, total } = store.list(query);
        res.set("X-Total-Count", String(total)).json(items);
      });
notes: |
  Send GET /api/products?maxPrice=cheap&sort=random&limit=500: three fields, three messages, one 400.
```

```slide
type: compare
title: "400 or 404?"
left:
  label: "400 Bad Request"
  color: accent
  title: The request is malformed
  items:
    - "/api/products/Lamp! (not an id)"
    - "?limit=500, ?maxPrice=cheap"
    - "A body with price: \"450\""
right:
  label: "404 Not Found"
  color: teal
  title: Well-formed, but nothing there
  items:
    - "/api/products/sofa"
    - "/api/orders/SL-9999"
    - "A route that doesn't exist"
notes: |
  The client can fix a 400 by changing the request. A 404 means: ask for something else.
```

```slide
type: section
title: Handling Errors in Express
subtitle: One handler, one JSON format
```

## Handling Errors in Express

### How errors reach the error handler

| Where the error happens | Express 5 |
|---|---|
| A synchronous `throw` in a handler or middleware | caught, sent to the error handler |
| An `async` handler that rejects (`await` fails, or `throw` after an `await`) | caught, sent to the error handler (new in Express 5) |
| `next(error)` | sent to the error handler |
| A callback, timer or event handler outside the request's call stack | **not** caught: the process crashes, unless you call `next(error)` yourself |

Example 06 has one route for each row. `/escape` throws inside a `setTimeout`: Express has already moved on, the
error is "uncaught", and the server stops.

### The error handler

An error-handling middleware has **four** parameters, `(error, req, res, next)`, and goes **after** every route.
Express recognises it by the number of parameters, so keep all four even if you don't use `next`:

```ts
// src/middleware/errors.ts
export class HttpError extends Error {
  status: number;
  fields: Record<string, string>;
  constructor(status: number, message: string, fields: Record<string, string> = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.fields = fields;
  }
}

export const notFound: RequestHandler = (req, _res, next) => next(new HttpError(404, `Cannot ${req.method} ${req.path}`));

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);                       // too late: let Express close the connection
  if (error instanceof HttpError)
    return void res.status(error.status).json({ message: error.message, fields: error.fields });
  if (error instanceof z.ZodError)
    return void res.status(400).json({ message: "Please check the highlighted fields.", fields: fieldErrors(error) });
  if (error?.type === "entity.parse.failed")
    return void res.status(400).json({ message: "The request body isn't valid JSON.", fields: {} });
  console.error(`[${req.id}]`, error);                           // a bug: log everything…
  const show = process.env.NODE_ENV !== "production";
  res.status(500).json({ message: show ? error.message : "Something went wrong on our side.", fields: {}, requestId: req.id });
};
```

### One format, everywhere

Every error from ShopLite's API has the same shape, which is exactly what milestone 6's React checkout already reads:

```json
{ "message": "Please check the highlighted fields.", "fields": { "price": "Invalid input: expected number, received string" } }
```

- `message` is for people: shown in an alert.
- `fields` maps a form field to its problem: shown next to the field.
- 500s also carry the `requestId`, which support can look up in the logs.

### Client errors and server errors

| | 4xx: the client's problem | 5xx: our problem |
|---|---|---|
| Examples | bad input, not found, not allowed, conflict | a bug, the database is down |
| Log it? | usually not (maybe as info) | always, with the request id and the stack |
| Show details? | yes: help the client fix it | **no**, in production: details help attackers |

Routes throw `HttpError`s for the problems they know about (`throw new HttpError(409, "…already exists")`); anything
else is unexpected and becomes a 500.

### Errors outside requests

```ts
// src/server.ts
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
  server.close(() => process.exit(1));
});
```

A rejected promise that nobody awaited, or an exception thrown in a timer, means the program is in an unknown state.
Log it, stop accepting requests, and exit: the hosting platform (or a process manager) starts a fresh process. Trying
to "keep going" is how data gets corrupted.

::: deprecated Wrapping async handlers (`try`/`catch` + `next(err)`, `express-async-errors`, `asyncHandler`) → Express 5's built-in handling
#### What it is
In Express 4, a rejected promise in a handler was ignored: the request hung and Node.js printed an "unhandled
rejection" warning. So every async route was wrapped: `try { … } catch (err) { next(err) }`, or a helper
`asyncHandler(fn)`, or the `express-async-errors` package that patched Express.

#### Why it's deprecated
Express 5 catches rejected promises from handlers and middleware itself and passes them to the error handler, exactly
like a synchronous `throw`. The wrappers are now noise.

#### What replaced it
Plain `async` handlers that `throw` or let `await` reject. Use `try`/`catch` only when you want to *handle* an error
in the route (retry, fall back, or turn a database error into a specific `HttpError`), not just to forward it.

#### When you'll still see it
In every Express 4 project and most tutorials. Removing the wrappers is a safe part of an Express 5 upgrade.
:::

::: task Task 02: error handling
In `tasks/02-errors/errors.ts`, write `HttpError`, the `notFound` handler and `errorHandler({ production, log })`.
`app.ts` (already written) throws an `HttpError` (sync and async), a `ZodError` and a bug, and receives invalid JSON.
Every error must come back as `{ message, fields }` with the right status; bugs are logged and, in production, hidden.
`npm run task tasks/02-errors` runs its 7 tests.
:::

::: solution
```ts
export function errorHandler({ production, log }: { production: boolean; log: (error: unknown) => void }): ErrorRequestHandler {
  return (error, _req, res, next) => {
    if (res.headersSent) return next(error);
    if (error instanceof HttpError) return void res.status(error.status).json({ message: error.message, fields: error.fields });
    if (error instanceof z.ZodError) {
      const fields: Record<string, string> = {};
      for (const issue of error.issues) fields[issue.path.join(".")] ??= issue.message; // the first message per field
      return void res.status(400).json({ message: "Please check the highlighted fields.", fields });
    }
    if (error?.type === "entity.parse.failed") return void res.status(400).json({ message: "The request body isn't valid JSON.", fields: {} });
    log(error);
    res.status(500).json({ message: production || !(error instanceof Error) ? "Something went wrong on our side." : error.message, fields: {} });
  };
}
```

`HttpError` sets its fields in the constructor body: parameter properties (`constructor(public status: number)`) can't
be stripped by Node.js. Client errors return before `log()`, so the logs only hold real problems.
:::

::: ar
في Express 5 يصل إلى معالج الأخطاء كل خطأ يُرمى في دالة متزامنة، وكل promise مرفوضة في دالة async، وكل ما يُمرر إلى next(error)؛ أما الخطأ داخل مؤقت أو حدث خارج الطلب فيُسقط العملية. معالج الأخطاء middleware بأربعة معاملات يوضع بعد كل المسارات. نستخدم صنف HttpError للأخطاء التي نعرفها، ونحوّل أخطاء zod إلى 400 مع رسالة لكل حقل، وكل ما عدا ذلك خطأ برمجي نسجله ونعيد 500 دون تفاصيل في بيئة الإنتاج. كل الأخطاء بصيغة واحدة: message للمستخدم و fields لكل حقل في النموذج، وهي الصيغة التي يقرؤها متجر React. الأخطاء خارج الطلبات نسجلها ثم نوقف العملية لتعيد المنصة تشغيلها.
:::

```slide
type: cards
title: How errors reach the handler (Express 5)
cards:
  - title: "throw"
    text: "In a handler or middleware: caught."
    icon: "↯"
    color: teal
  - title: "async rejection"
    text: "await fails, or throw after await: caught (new in 5)."
    icon: "⏳"
    color: teal
  - title: "next(error)"
    text: "For callbacks and events: caught."
    icon: "→"
    color: teal
  - title: "In a timer or event"
    text: "Outside the request: NOT caught. The process crashes."
    icon: "✕"
notes: |
  Example 06: try /sync, /async, /callback, /bug, then /escape last, because it stops the server.
```

```slide
type: code
title: One error handler, one format
lang: ts
file: src/middleware/errors.ts
steps:
  - caption: "**HttpError** for the problems a route knows about."
    code: |
      export class HttpError extends Error {
        status: number;
        fields: Record<string, string>;
        constructor(status: number, message: string, fields: Record<string, string> = {}) {
          super(message);
          this.status = status;
          this.fields = fields;
        }
      }
      throw new HttpError(409, `A product with the id "${id}" already exists.`, { id: "Choose another id." });
  - caption: "**Four parameters**, added last: known errors become 4xx JSON."
    code: |
      export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
        if (res.headersSent) return next(error);
        if (error instanceof HttpError)
          return void res.status(error.status).json({ message: error.message, fields: error.fields });
        if (error instanceof z.ZodError)
          return void res.status(400).json({ message: "Please check the highlighted fields.", fields: fieldErrors(error) });
  - caption: "**Everything else is a bug**: log it, hide it in production."
    code: |
      // …still inside errorHandler
      console.error(`[${req.id}]`, error);
      const show = process.env.NODE_ENV !== "production";
      res.status(500).json({ message: show ? error.message : "Something went wrong on our side.",
                             fields: {}, requestId: req.id });
notes: |
  The JSON shape { message, fields } is what milestone 6's checkout already shows. The back end meets the front end here.
```

```slide
type: compare
title: Client errors and server errors
left:
  label: "4xx"
  color: teal
  title: The client can fix it
  items:
    - "Bad input, not found, conflict"
    - "Explain: message + fields"
    - "Usually not logged"
right:
  label: "5xx"
  color: accent
  title: Our problem
  items:
    - "A bug, the database is down"
    - "Always logged, with the request id"
    - "No details in production"
notes: |
  A stack trace in a response tells an attacker your file layout and library versions.
```

```slide
type: lab
label: Task
title: "Task 02: error handling"
goal: Every error becomes { message, fields }, with the right status.
tasks:
  - "Open `code/tasks/02-errors/errors.ts` (read app.ts)"
  - "HttpError: status and fields, no parameter properties"
  - "notFound: a 404 HttpError to next()"
  - "errorHandler: HttpError, ZodError, bad JSON, bugs"
  - "npm run task tasks/02-errors"
starter: code/tasks/02-errors/
done:
  - "Type check passes and all 7 tests pass"
notes: |
  The production test checks the message is hidden. Solution in solutions/02-errors/.
```

```slide
type: lab
label: Homework
title: "Homework two: product reviews"
goal: A nested router with validation, 404s and a rating.
tasks:
  - "Open `code/assignments/homework-two/app.ts`"
  - "A router at /api/products/:id (mergeParams)"
  - "GET and POST /reviews, with zod for the query and body"
  - "GET /rating: average to one decimal, or null"
  - "npm run task assignments/homework-two"
starter: code/assignments/homework-two/
done:
  - "Type check passes and all 7 tests pass"
notes: |
  It reuses src/middleware/: errors, requestId and validate. Solution in solutions/homework-two/.
```

## Homework Two

In `code/assignments/homework-two/app.ts`, add **product reviews** to ShopLite, using the middleware from `src/`:

1. A router mounted at `/api/products/:id`, with `mergeParams`, whose first middleware answers **404**
   `There's no product with the id "<id>".` when the product doesn't exist.
2. `GET /api/products/:id/reviews?sort=newest|stars&limit=1..50` (defaults `newest`, 20), validated with zod.
3. `POST /api/products/:id/reviews` with `{ name, stars (whole, 1–5), text (10–500 characters) }`: **201**, a
   `Location` header, an id and a `createdAt` date; invalid bodies get **400** with one message per field.
4. `GET /api/products/:id/rating` → `{ productId, average, count }`, the average rounded to one decimal, or `null`
   when there are no reviews.

`npm run task assignments/homework-two` runs its 7 tests. Bonus: limit `POST` to 5 reviews a minute per client with
the `rateLimit` factory from example 02 (or `express-rate-limit`), and answer 429 with a `Retry-After` header.

::: mistakes
- Forgetting `next()` in a middleware (the request hangs), or calling `next()` after sending a response.
- Adding `express.json()` after the routes that need `req.body`, or the 404 handler before the routes.
- An error handler with three parameters: Express treats it as ordinary middleware and never passes it errors.
- Setting a header inside `res.on("finish")`: the headers are already sent.
- Trusting `req.query` values: using them as numbers without converting, or crashing when they're arrays.
- Trying to assign to `req.query` in Express 5 (it's read-only): keep validated values in `res.locals`.
- Answering 200 with `{ error: … }`, or sending stack traces and database messages to clients in production.
- Logging client errors (400, 404) as if they were bugs, so the real problems drown.
- Wrapping every async handler in `try`/`catch` just to call `next(err)` (Express 5 does it).
- Throwing in a `setTimeout` or event callback and expecting the error handler to catch it.
- `cors({ origin: "*" })` with credentials, or thinking CORS protects the API from scripts.
- Defining `/:id` before `/featured` in the same router, or nesting routers three levels deep.
- Reading the API key or other secrets from code instead of the environment.
:::

::: discussion
1. ShopLite's API checks the product body with zod, and the React admin form checks it too. Why both? Which one can
   you skip?
2. Where in the middleware order would you put authentication, and why there?
3. A teammate wants to return `200 { success: false, error: "Not found" }` for every error "so the front end only
   checks one thing". What would you say?
4. Should a 404 for an unknown product be logged? A 404 for an unknown route? What about many 401s from one address?
5. ShopLite's list keeps a plain array and puts the total in a header. What are the pros and cons compared with
   `{ data: [...], total: 6 }`?
6. When would you split ShopLite's API into `/api/v1` and `/api/v2`? What does it cost to keep both?
:::

::: quiz
1. What can a middleware do with a request, and what are the three ways it can finish?
2. In what order does Express run middleware and routes?
3. What's the difference between `app.use(fn)`, `app.use("/api", fn)` and `app.get("/x", fn, handler)`?
4. What does `next("route")` do? And `next(new Error("x"))`?
5. How can a middleware log the status code of a response it runs before?
6. What is a middleware factory, and why are they easier to test?
7. Why does the request id middleware check the incoming header's format?
8. What do `express.json`, `express.urlencoded` and `express.static` do? What's `express.json`'s default size limit?
9. What does helmet do? What does cors do, and whom does CORS protect?
10. Why does a nested reviews router need `mergeParams: true`?
11. What does `router.param("id", fn)` do?
12. What types can a query value have, and why must you validate it?
13. What do `z.coerce.number()` and `.default()` do in a query schema?
14. When should a request get 400 rather than 404?
15. How does Express recognise an error-handling middleware, and where does it go?
16. Which errors does Express 5 catch automatically, and which does it miss?
17. What should a 500 response contain in production, and what should be logged?
18. What should a server do after an unhandled promise rejection, and why?
:::

::: answers
1. Read or change the request or response; it finishes by calling `next()`, calling `next(error)`, or sending a response.
2. In the order they were added (`app.use`, `app.get`…), from the top, until one sends a response.
3. Every request; only paths starting with `/api`; only `GET /x`, with `fn` running before `handler`.
4. Skips the remaining handlers of the current route and tries the next matching route; jumps to the error-handling middleware.
5. By listening for the response's `"finish"` event and reading `res.statusCode` there.
6. A function that takes options and returns a middleware; a test can pass its own options (a fake logger, a known key).
7. Header values come from clients and could be huge or contain anything; only well-formed ids are kept, others replaced.
8. Parse JSON bodies; parse HTML form bodies; serve files from a folder. 100 kB.
9. helmet sets security headers; cors tells browsers which other origins may read the API's responses. It protects users' browsers, not the API.
10. A router's `req.params` only has its own path's parameters; `mergeParams` adds the parent's `:id`.
11. Runs `fn` once per request, before the router's routes whose path contains `:id`, with the value as an argument.
12. A string, `undefined`, or an array of strings (when repeated); anything can be sent, and using it unchecked crashes or gives `NaN`.
13. Converts the string to a number (and rejects non-numbers); fills in a value when the parameter is missing.
14. 400 when the request is malformed (bad id format, invalid value); 404 when it's well-formed but the resource doesn't exist.
15. It has four parameters `(error, req, res, next)`; after all routes and middleware.
16. Synchronous throws and rejected promises in handlers and middleware; it misses errors thrown in timers, callbacks and event handlers outside the request.
17. A generic message (and the request id); the log gets the full error, stack and request id.
18. Log it, stop accepting requests and exit; the process is in an unknown state, and the platform restarts a clean one.
:::

```slide
type: quiz
question: "An async handler's await rejects. What does Express 5 do?"
options:
  - "Nothing: the request hangs"
  - "Passes the error to the error handler"
  - "Crashes the process"
  - "Answers 200"
answer: 1
explain: "Express 5 treats a rejected promise like a thrown error. Express 4 needed try/catch and next(err)."
```

```slide
type: quiz
question: "Which function does Express treat as error-handling middleware?"
options:
  - "(req, res) => …"
  - "(req, res, next) => …"
  - "(error, req, res, next) => …"
  - "Any function named errorHandler"
answer: 2
explain: "Four parameters. Keep next even if you don't use it."
```

```slide
type: quiz
question: "GET /api/products/Lamp! What's the right answer?"
options:
  - "404: no such product"
  - "400: that isn't a valid id"
  - "500"
  - "200 with an empty object"
answer: 1
explain: "Check the shape first (400), then whether it exists (404)."
```

```slide
type: quiz
question: "req.query.tag for ?tag=usb&tag=new is…"
options:
  - "\"usb\""
  - "\"new\""
  - "[\"usb\", \"new\"]"
  - "\"usb,new\""
answer: 2
explain: "Repeated keys become arrays. Validate: a query value can be a string, an array or missing."
```

```slide
type: recap
items:
  - "Middleware: (req, res, next); runs in order; next(), next(error) or a response"
  - "Your own: request ids, loggers, guards, validators; factories for options"
  - "Built-in: json, urlencoded, static, Router; plus helmet, cors, morgan"
  - "A router per resource, mounted; router.param; nested with mergeParams"
  - "Params and queries are strings: validate with zod; 400 before 404"
  - "One error handler, last; HttpError; { message, fields }; hide 500 details"
notes: |
  Next session: the catalogue moves from a JSON file into MongoDB, with Mongoose models, CRUD and database errors.
```
