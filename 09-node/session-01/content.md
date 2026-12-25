---
track: React Track
course: "Introduction to Backend: Node.js + Express"
courseShort: NE
courseNo: "09"
session: 1
title: Introduction to Node.js and Express
subtitle: JavaScript on the server, the event loop, npm, and a first API for ShopLite
glyph: "{n}"
version: "1.0"
objectives:
  - Explain what Node.js is, where it came from, what it's good at and what it isn't
  - Set up Node.js, an editor and the tools to send requests, and run TypeScript files directly with Node.js
  - Describe Node.js's architecture (V8, libuv, one JavaScript thread) and predict how the event loop orders work
  - Use npm to start a project, install packages, run scripts and read semantic versions and the lockfile
  - Build an Express server that answers HTML and JSON, and test it with supertest
  - Write routes with methods, route parameters, query strings and the right status codes
prerequisites:
  - "JavaScript and TypeScript courses: modules, async/await, types"
  - "React course: what the browser expects from an API (JSON, status codes)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: `npm install`, then `npm run dev` for the ShopLite API (`src/`) on port 4000"
  - "`code/examples/`: six examples, run with `npm run example 01` to `06`; `requests.http` to try them"
  - "`code/tasks/` and `code/solutions/`: a hello API; the catalogue API"
  - "`code/assignments/homework-one/`: the delivery API"
outline:
  - "Overview of Node.js: History, Features, and Use Cases"
  - Setting Up Your Development Environment
  - Understanding the Node.js Architecture and Event Loop
  - Introduction to NPM (Node Package Manager)
  - Building Your First Express Server
  - Basic Routing in Express
flow:
  - "What Node.js is, its history, and what it's for"
  - "Installing Node.js, the editor, a request tool; running .ts files"
  - "V8, libuv, one thread; the event loop phases; example 02 and 03"
  - "npm init, install, scripts, versions and the lockfile"
  - "Express: app, routes, responses; supertest"
  - "Methods, params, query strings, status codes; tasks 01 and 02; homework one"
titleNotes: |
  For eight courses ShopLite has run in the browser. From today it gets a server of its own: an API that the React app
  calls, and that later stores products, orders and accounts in a database. This first session explains how Node.js
  runs JavaScript outside the browser and builds the first read-only version of the API.
agendaNotes: |
  Six outline topics. The first three are about Node.js itself; the last three build the API. The event loop is the
  idea students most often get wrong, so give example 02 time: everyone guesses, then runs it.
---

# Introduction to Node.js and Express

Until now everything students built ran in the browser. The shop's catalogue, its rules and its orders lived in files
and `localStorage`, and the React app's "API" was a pretend one inside the browser. A real shop needs a **server**:
one place that holds the data, checks every order, and answers the website, the mobile app and the admin panel.

**Node.js** lets us write that server in the language students already know. This course builds **ShopLite's API**
step by step: a read-only catalogue today, middleware and error handling in Session 2, a MongoDB database in Session 3,
and a complete REST API with accounts and tokens in Session 4. The course project then connects the React shop to it.

::: ar
حتى الآن كان كل ما بنيناه يعمل داخل المتصفح. المتجر الحقيقي يحتاج خادماً (server) يحفظ البيانات ويتحقق من كل طلب ويجيب الموقع وتطبيق الهاتف ولوحة الإدارة. يتيح لنا Node.js كتابة هذا الخادم بلغة JavaScript التي نعرفها. نبني في هذه الدورة واجهة ShopLite البرمجية (API) خطوة بخطوة: كتالوج للقراءة فقط اليوم، ثم الـ middleware ومعالجة الأخطاء، ثم قاعدة بيانات MongoDB، ثم REST API كاملة مع الحسابات والرموز (tokens).
:::

```slide
type: section
title: "Overview of Node.js"
subtitle: History, features and use cases
```

## Overview of Node.js: History, Features, and Use Cases

### What Node.js is

**Node.js is a JavaScript runtime**: a program that runs JavaScript outside a browser. It takes Chrome's JavaScript
engine, **V8**, and adds what a server needs and a web page must never have: access to files, the network, processes
and the operating system. It does *not* have `window`, `document` or the DOM; it has `process`, `fs`, `http` and
`Buffer` instead.

```bash
node --version          # v26.13.0
node                    # an interactive prompt (the REPL): try 1 + 1, then .exit
node hello.js           # run a file
```

The same language, two very different hosts:

| | In the browser | In Node.js |
|---|---|---|
| Global object | `window` (and `globalThis`) | `globalThis` (and `global`) |
| Page | `document`, the DOM, events | none |
| Files | only what the user picks | `node:fs`: read and write anything the process may |
| Network | `fetch`, limited by CORS | `fetch`, plus servers: `node:http`, sockets |
| Modules | `<script type="module">` | ES modules (`import`) and CommonJS (`require`) |
| Who runs it | every visitor, on their device | you, on your server |

### A short history

| Year | What happened |
|---|---|
| 2009 | Ryan Dahl presents Node.js: V8 plus an event loop, so one process can handle thousands of connections without a thread for each |
| 2010 | **npm**, the package manager, and **Express**, the web framework most Node.js servers still use |
| 2014–2015 | A disagreement over how fast Node.js should move leads to a fork, **io.js**; they merge back under the new **Node.js Foundation** |
| 2015 | The first **LTS** (long-term support) release; ES2015 features arrive |
| 2019 | The Node.js and JS Foundations merge into the **OpenJS Foundation**, which looks after Node.js today |
| 2020 | ES modules are stable (Node.js 14) |
| 2022–2024 | Built-in `fetch`, a test runner (`node --test`), `--watch` and `--env-file` |
| 2025 | Node.js runs TypeScript files directly ("type stripping", on by default from 22.18 and 23.6) |
| 2026 | **Node.js 26** becomes LTS in October, with the `Temporal` date API on by default; from Node.js 27 there is one major release a year |

**Release lines.** Even-numbered versions (22, 24, 26) become **LTS**: supported for about 30 months, which is what
servers should run. Odd versions (25) are short-lived "Current" releases for trying new features. In December 2026,
**Node.js 26 is the Active LTS**, 24 is in maintenance and 22 receives only security fixes until April 2027. Use 26 for
this course; the code also runs on 22.18 or newer.

### Features that matter on a server

- **Non-blocking I/O.** Reading a file, querying a database or calling another API doesn't stop the program: Node.js
  starts the work, carries on with other requests, and runs a callback (or resolves a promise) when the work is done.
- **One language for the whole stack.** The React app, the API and the build tools are all JavaScript or TypeScript.
  ShopLite's delivery rules (`delivery.ts`) can run in the browser *and* on the server.
- **npm.** The biggest package registry there is: Express, database drivers, authentication, testing.
- **A batteries-included standard library**: `node:http`, `node:fs`, `node:crypto`, `node:test`, `node:path`,
  streams, workers, and `fetch`.
- **Fast to start, light to run**, which suits containers and serverless platforms.

### Use cases

| Good fit | Why |
|---|---|
| **REST and GraphQL APIs** (ShopLite's) | Lots of small I/O jobs: read a database, call a service, answer JSON |
| **Real-time apps**: chat, live order tracking, notifications | Many open connections (WebSockets) that are idle most of the time |
| **Back ends for front ends** and server-side rendering (Next.js, React Router) | The same language as the React app |
| **Tools**: Vite, ESLint, TypeScript's tooling, test runners, CLIs | Runs anywhere, installs with npm |
| **Serverless functions** and edge workers | Starts in milliseconds |
| Streaming: file uploads, video, logs | Streams process data piece by piece without loading it all |

| Not the best fit | Why, and what to do |
|---|---|
| Heavy computation: video encoding, machine learning, big reports | It blocks the one JavaScript thread (example 03). Use worker threads, a queue and a separate service, or another language |
| Programs that need many CPU cores for one task | Use `worker_threads` or several processes, or Go, Rust, Java |

Companies running Node.js in production include Netflix, PayPal, LinkedIn, Walmart and Uber, and in Egypt many
startups' back ends. Alternatives students will hear of: **Deno** and **Bun** (newer JavaScript runtimes that also run
TypeScript and most npm packages), and other languages' frameworks: Django or FastAPI (Python), Laravel (PHP),
Spring (Java), ASP.NET (C#), Go.

::: deprecated `require()` and CommonJS → ES modules (`import`/`export`)
#### What it is
Node.js began with its own module system, **CommonJS**: `const express = require("express")` and
`module.exports = app`, with the globals `__dirname` and `__filename`. Most tutorials and older packages still use it.

#### Why it's deprecated
JavaScript now has a standard module system, ES modules, used by browsers, bundlers, Deno and Bun. CommonJS loads
modules synchronously, can't use top-level `await`, and makes it harder for tools to remove unused code. New packages
are increasingly ESM-only (React Router 8, MSW, many others).

#### What replaced it
**ES modules**: `"type": "module"` in `package.json`, `import`/`export`, top-level `await`, and `import.meta.dirname`
/ `import.meta.filename` instead of `__dirname` / `__filename`. Since Node.js 22, `require()` can also load an ES
module, which makes mixing the two much easier.

#### When you'll still see it
In older projects and tutorials, in config files named `.cjs`, and in packages that publish CommonJS. Every package
in this course works with `import`. (CommonJS isn't removed from Node.js and won't be.)
:::

::: ar
Node.js بيئة تشغيل لـ JavaScript خارج المتصفح: يجمع محرك V8 من Chrome مع ما يحتاجه الخادم من وصول للملفات والشبكة ونظام التشغيل، لكن دون window أو DOM. ظهر عام 2009 على يد Ryan Dahl، ثم جاء npm و Express عام 2010، وتشرف عليه اليوم مؤسسة OpenJS. الإصدارات الزوجية (22 و24 و26) إصدارات دعم طويل (LTS) وهي ما يُستخدم في الخوادم؛ في ديسمبر 2026 الإصدار 26 هو الـ Active LTS. أهم مزاياه: الإدخال والإخراج غير الحاجب (non-blocking I/O)، ولغة واحدة للواجهة والخادم، ومكتبة npm الضخمة. يناسب الـ APIs والتطبيقات اللحظية والأدوات، ولا يناسب الحسابات الثقيلة التي تحجب الخيط الوحيد. نستخدم ES modules بدلاً من require القديمة.
:::

```slide
type: cards
title: What Node.js is
cards:
  - title: "A JavaScript runtime"
    text: "Chrome's V8 engine, outside the browser."
    icon: "V8"
  - title: "With server powers"
    text: "Files, network, processes: fs, http, crypto."
    icon: "⚙"
    color: teal
  - title: "Without the page"
    text: "No window, no document, no DOM."
    icon: "✕"
  - title: "Event-driven"
    text: "Non-blocking I/O: thousands of connections, one thread."
    icon: "⟳"
    color: teal
notes: |
  Run node in a terminal and type globalThis.window (undefined) and process.version. Same language, different host.
```

```slide
type: diagram
title: From 2009 to Node.js 26 LTS
steps:
  - caption: "**2009–2015**: Node.js, npm and Express; io.js forks and merges back."
    nodes:
      - { id: a, label: "2009 Node.js", x: 0.3, y: 1.4, w: 2.2, h: 0.9, style: accent }
      - { id: b, label: "2010 npm + Express", x: 2.9, y: 1.4, w: 2.8, h: 0.9, style: mist }
      - { id: c, label: "2015 first LTS", x: 6.1, y: 1.4, w: 2.4, h: 0.9, style: mist }
      - { id: d, label: "2019 OpenJS", x: 8.9, y: 1.4, w: 2.2, h: 0.9, style: mist }
    edges:
      - [a, b]
      - [b, c]
      - [c, d]
  - caption: "**2020–2026**: ES modules, fetch, --watch, TypeScript, and 26 LTS."
    nodes:
      - { id: e, label: "2020 ES modules", x: 0.3, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: f, label: "2022–24 fetch, --watch", x: 3.3, y: 1.4, w: 3.0, h: 0.9, style: mist }
      - { id: g, label: "2025 runs .ts", x: 6.7, y: 1.4, w: 2.2, h: 0.9, style: mist }
      - { id: h, label: "2026 Node 26 LTS", x: 9.3, y: 1.4, w: 2.8, h: 0.9, style: teal }
    edges:
      - [e, f]
      - [f, g]
      - [g, h]
notes: |
  Even versions become LTS: that's what servers run. Odd versions are for trying features.
```

```slide
type: compare
title: Where Node.js fits
left:
  label: "Good fit"
  color: teal
  title: Lots of waiting, little computing
  items:
    - "REST APIs like ShopLite's"
    - "Chat, live tracking, notifications"
    - "Server rendering, tools, serverless"
right:
  label: "Think twice"
  color: accent
  title: Heavy computing
  items:
    - "Video encoding, ML, big reports"
    - "They block the one thread"
    - "Workers, a queue, or another language"
notes: |
  Most web back ends spend their time waiting for the database and the network. That's what Node.js is built for.
```

```slide
type: section
title: Setting Up Your Environment
subtitle: Node.js, an editor, a way to send requests
```

## Setting Up Your Development Environment

### Install Node.js

Install the **LTS** version from [nodejs.org](https://nodejs.org), or better, through a **version manager**, so each
project can use the version it needs:

| System | Version manager | Install and use Node.js 26 |
|---|---|---|
| Windows | **fnm** (`winget install Schniz.fnm`) or nvm-windows | `fnm install 26` then `fnm use 26` |
| macOS, Linux | **fnm** or **nvm** | `nvm install 26` then `nvm use 26` |
| Any | **Volta**, or the official installer | `volta install node@26` |

```bash
node --version     # v26.x
npm --version      # 11.x (npm comes with Node.js)
```

Add a `.nvmrc` (or `.node-version`) file with `26` to a project, and an `"engines": { "node": ">=22.18" }` entry in
`package.json`, so everyone on the team uses a supported version.

### The editor and its extensions

**VS Code** with: ESLint or **oxlint**, Prettier, the **REST Client** extension (sends the requests in a `.http` file
with one click), **MongoDB for VS Code** (Session 3), and the built-in **JavaScript debugger**. Use the editor's
terminal (`` Ctrl+` ``) for `npm` commands.

### A way to send requests

A browser only sends `GET` requests from its address bar. To try `POST`, `PUT` and `DELETE`, use one of:

- **REST Client** in VS Code with `.http` files, like `code/examples/requests.http`: requests that live in the repo.
- **curl** in the terminal: `curl -i http://localhost:4000/api/products/lamp`
  (`-i` shows the status and headers; `-X POST -H "Content-Type: application/json" -d '{"text":"hi"}'` sends JSON).
- **Bruno**, **Postman** or **Thunder Client**: apps with collections, environments and history.

### Running TypeScript with Node.js

Node.js 22.18 and newer **run `.ts` files directly**: it removes the type annotations as it loads each file ("type
stripping") and runs what's left. There's no build step and no extra tool:

```bash
node src/server.ts                 # runs TypeScript
node --watch src/server.ts         # restarts whenever a file changes
tsc                                # type-checks only ("noEmit": true): Node.js never reads the types
```

Type stripping only *removes* types, so code must use **erasable** TypeScript only: no `enum`, no `namespace`, no
parameter properties (`constructor(private x: number)`). `"erasableSyntaxOnly": true` in `tsconfig.json` makes the
compiler warn about them; the TypeScript course taught the same settings. Imports include the `.ts` extension:
`import { createApp } from "./app.ts"`.

### A project's files

```text
code/
├─ package.json        name, scripts, dependencies ("type": "module")
├─ tsconfig.json       type checking only: strict, nodenext, erasableSyntaxOnly
├─ .env                settings and secrets for your machine (never committed)
├─ src/                the app: app.ts (routes), server.ts (starts it)
├─ data/               products.json (MongoDB from Session 3)
└─ node_modules/       installed packages (never committed)
```

Settings that differ between machines (the port, the database address, secret keys) come from **environment
variables**, read with `process.env.PORT`. Node.js reads a `.env` file itself with `--env-file=.env` (or
`--env-file-if-exists=.env`, as the `dev` script does), so the `dotenv` package is no longer needed.

::: deprecated `nodemon`, `ts-node` and compiling TypeScript first → `node --watch` and type stripping
#### What it is
Node.js projects installed **nodemon** to restart the server on every save, and **ts-node** (or `tsc` into a `dist/`
folder, or `ts-node-dev`, or `tsx`) to run TypeScript. `dotenv` loaded the `.env` file.

#### Why it's deprecated
Node.js does all three itself now: `--watch` (stable since 22), type stripping (on by default since 22.18), and
`--env-file`. Each extra tool was another dependency, another config file and another thing that broke on upgrades;
ts-node in particular struggled with ES modules.

#### What replaced it
`node --watch --env-file-if-exists=.env src/server.ts`. `tsc --noEmit` (or `"noEmit": true`) only checks types,
in the editor, before commits and in CI.

#### When you'll still see it
In most tutorials and existing projects. `tsx` is still useful for TypeScript features that can't be erased (enums,
decorators in some setups), and bigger projects may still compile with `tsc` or a bundler for production.
:::

::: ar
نثبّت إصدار Node.js الـ LTS (الإصدار 26)، والأفضل عبر مدير إصدارات مثل fnm أو nvm حتى يستخدم كل مشروع إصداره. نستخدم VS Code مع إضافات منها REST Client لإرسال الطلبات من ملفات .http، أو curl أو Bruno أو Postman لتجربة POST و PUT و DELETE. منذ الإصدار 22.18 يشغّل Node.js ملفات TypeScript مباشرة بحذف الأنواع (type stripping) دون خطوة بناء، ويبقى tsc للتحقق من الأنواع فقط، لذلك نكتب TypeScript قابلة للحذف فقط (بدون enum). الإعدادات والأسرار تأتي من متغيرات البيئة ومن ملف .env لا يُرفع إلى Git، ويقرؤه Node.js بنفسه عبر ‎--env-file. لم نعد نحتاج nodemon و ts-node و dotenv.
:::

```slide
type: code
title: Set up a project
lang: bash
file: Terminal
steps:
  - caption: "**Install** Node.js 26 LTS with a version manager."
    code: |
      fnm install 26        # or: nvm install 26
      node --version        # v26.x
      npm --version         # 11.x
  - caption: "**Run** TypeScript directly; **watch** restarts on save."
    code: |
      node src/server.ts
      node --watch --env-file-if-exists=.env src/server.ts
      tsc                   # type check only (noEmit)
  - caption: "**Send** requests: curl, REST Client (.http) or Bruno."
    code: |
      curl -i http://localhost:4000/api/products/lamp
      curl -X POST http://localhost:3006/api/notes \
        -H "Content-Type: application/json" -d '{"text":"Call the courier"}'
notes: |
  Everyone runs node --version now. Anyone below 22.18 installs 26 before the next topic.
```

```slide
type: cards
title: Rules for TypeScript that Node.js runs
cards:
  - title: "Erasable only"
    text: "No enum, namespace or parameter properties."
    icon: "TS"
  - title: "Extensions in imports"
    text: "import { createApp } from \"./app.ts\""
    icon: ".ts"
    color: teal
  - title: "tsc only checks"
    text: "\"noEmit\": true. Node.js never reads the types."
    icon: "✓"
  - title: "Secrets in .env"
    text: "process.env.PORT; --env-file; never commit it."
    icon: "🔑"
    color: teal
notes: |
  Type stripping deletes the types and runs the rest. A type error never stops the server: run npm run check.
```

```slide
type: section
title: Architecture and the Event Loop
subtitle: One JavaScript thread, and how it never waits
```

## Understanding the Node.js Architecture and Event Loop

### The pieces

```text
   your code (JavaScript / TypeScript)
   ───────────────────────────────────────────
   Node.js APIs: fs, http, crypto, timers, streams     ← written in JavaScript and C++
   ───────────────────────────────────────────
   V8: runs JavaScript       libuv: the event loop, a thread pool,
   (one call stack)          the OS's async I/O (epoll, kqueue, IOCP)
   ───────────────────────────────────────────
   the operating system: files, network, timers
```

- **V8** compiles and runs your JavaScript, on **one thread** with **one call stack**. Only one piece of your code runs
  at any moment.
- **libuv** is a C library that does the waiting: network I/O goes straight to the operating system's async APIs;
  file reads, DNS lookups, `crypto` hashing and compression run on a small **thread pool** (4 threads by default).
- When a piece of work finishes, libuv puts its callback in a queue, and the **event loop** runs it on the JavaScript
  thread as soon as the stack is empty.

So Node.js is "single-threaded" for *your* code, but the waiting happens elsewhere, in parallel. A server answering
10,000 requests that each wait 50 ms for the database is mostly idle, and one thread keeps up easily.

### Blocking vs non-blocking

```ts
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";

const a = readFileSync("big.csv", "utf8"); // blocking: nothing else runs until the file is read
const b = await readFile("big.csv", "utf8"); // non-blocking: other requests are served while it's read
```

On a server, use the non-blocking version in anything that runs per request. `…Sync` functions are fine at start-up
(before the server listens) and in scripts.

The danger is **CPU work on the JavaScript thread**. Example 03 has a route that loops for 5 seconds: while it runs,
every other request waits, even ones that need no work at all. Open `/fast`, then `/block`, then `/fast` again.
`/wait` waits 5 seconds too, but with a timer, so `/fast` is still answered at once.

### The event loop, phase by phase

The loop goes round and round while there's something to wait for (an open server, a timer, a pending read). Each
turn has phases, each with its own queue of callbacks:

| Phase | Runs |
|---|---|
| **timers** | `setTimeout` and `setInterval` callbacks whose time has come |
| pending callbacks | some system errors from the last turn |
| **poll** | I/O callbacks: a file was read, a request arrived, a socket has data. Waits here when there's nothing else to do |
| **check** | `setImmediate` callbacks |
| close callbacks | `"close"` events, for example a socket that closed |

Between *every* callback, Node.js empties two more queues, so they run "as soon as possible":

1. the **`process.nextTick`** queue, and
2. the **microtask** queue: promise callbacks (`.then`, the rest of an `async` function after `await`) and
   `queueMicrotask`.

### Predict the order

Example 02 schedules ten things. Ask students to write down the order *before* running it:

```ts
console.log("1. sync");
setTimeout(() => console.log("2. setTimeout 0"), 0);
setImmediate(() => console.log("3. setImmediate"));
readFile(file, () => {
  console.log("4. readFile done");
  setTimeout(() => console.log("5. timer inside I/O"), 0);
  setImmediate(() => console.log("6. setImmediate inside I/O"));
});
Promise.resolve().then(() => console.log("7. promise"));
process.nextTick(() => console.log("8. nextTick"));
queueMicrotask(() => console.log("9. microtask"));
console.log("10. sync");
```

With Node.js 22 to 26 it prints `1 10 7 9 8 3 2 4 6 5`:

- **1, 10**: synchronous code always finishes first.
- **7, 9, 8**: microtasks, then `nextTick`. In an **ES module** the top-level code already runs inside a promise job,
  so the microtask queue is drained first; in a CommonJS file the order is `8 7 9`.
- **3, 2** (or **2, 3**): after the main code, whether a 0 ms timer is already "due" depends on how fast the machine
  is. This order is **not guaranteed**.
- **4**: the file read finishes in the poll phase.
- **6, 5**: inside an I/O callback, the check phase (setImmediate) always comes before the next timers phase.

The lesson isn't to memorise the table. It's: synchronous code first, then promise callbacks; everything else happens
"later", in an order your code shouldn't depend on. And anything slow on the thread delays *everything*.

### When you do need more CPU

- **`worker_threads`**: run CPU-heavy JavaScript on another thread (resizing product photos, building a PDF invoice).
- **Several processes**: run one Node.js process per CPU core behind a load balancer, or let the hosting platform do
  it.
- **A job queue** (BullMQ with Redis, for example): the API answers at once and a worker process does the slow part.
- `crypto.scrypt`, `zlib` and similar built-ins already use libuv's thread pool, as long as you use their async
  versions.

::: deprecated Callback-style APIs (`fs.readFile(path, cb)`) → promises and `async`/`await`
#### What it is
Node.js's original APIs take a callback whose first argument is an error: `fs.readFile(path, "utf8", (err, data) =>
{ … })`. Code that needed several steps nested callback inside callback ("callback hell"), and libraries like `async`
and `util.promisify` helped tame it.

#### Why it's deprecated
Nested callbacks are hard to read, easy to get wrong (forgetting to handle `err`, or calling the callback twice), and
don't work with `try`/`catch`. Promises compose, and `async`/`await` reads like ordinary code.

#### What replaced it
The promise versions: `node:fs/promises`, `node:timers/promises`, `node:stream/promises`, `node:dns/promises`, and
`await` at the top level of ES modules. Event-based APIs (servers, streams) still use events, and many have
async-iterator forms (`for await (const chunk of stream)`).

#### When you'll still see it
In older code and libraries, and in event listeners, which are callbacks by nature. Example 02 uses a callback on
purpose, to show the poll phase.
:::

::: ar
يتكون Node.js من محرك V8 الذي ينفّذ JavaScript على خيط واحد (thread) وstack واحد، ومن مكتبة libuv التي تتولى الانتظار: الشبكة عبر نظام التشغيل، والملفات والتشفير عبر مجموعة خيوط (thread pool). حين تنتهي عملية تُوضع الدالة المرتبطة بها في طابور، وتنفّذها حلقة الأحداث (event loop) عندما يفرغ الـ stack. مراحل الحلقة: timers ثم poll (الإدخال والإخراج) ثم check (setImmediate)، وبين كل دالة وأخرى تُفرَّغ طوابير nextTick والـ microtasks (الـ promises). القاعدة: الكود المتزامن أولاً ثم الـ promises، وما بعد ذلك ترتيبه غير مضمون فلا نعتمد عليه. الخطر الحقيقي هو العمل الحسابي الثقيل على الخيط الوحيد، فهو يؤخر كل الطلبات؛ نستخدم له worker_threads أو طابور مهام.
:::

```slide
type: diagram
title: Inside Node.js
steps:
  - caption: "**Your code** runs on **V8**: one thread, one call stack."
    nodes:
      - { id: code, label: "Your JavaScript / TypeScript", x: 3.0, y: 0.5, w: 6.2, h: 0.8, style: accent }
      - { id: api, label: "Node.js APIs: fs, http, crypto, timers", x: 3.0, y: 1.6, w: 6.2, h: 0.8, style: mist }
      - { id: v8, label: "V8: runs JS", x: 3.0, y: 2.7, w: 2.9, h: 0.8, style: teal }
      - { id: uv, label: "libuv: loop + thread pool", x: 6.3, y: 2.7, w: 2.9, h: 0.8, style: teal }
    edges:
      - [code, api]
      - [api, v8]
      - [api, uv]
  - caption: "**libuv** waits on the OS and queues callbacks; the **event loop** runs them when the stack is empty."
    nodes:
      - { id: req, label: "Request / file / timer", x: 0.3, y: 1.4, w: 3.0, h: 0.9, style: mist }
      - { id: os, label: "OS or thread pool", x: 3.7, y: 1.4, w: 2.7, h: 0.9, style: mist }
      - { id: q, label: "Callback queue", x: 6.8, y: 1.4, w: 2.5, h: 0.9, style: accent }
      - { id: stack, label: "Your callback runs", x: 9.7, y: 1.4, w: 2.5, h: 0.9, style: teal }
    edges:
      - [req, os]
      - [os, q]
      - [q, stack]
notes: |
  "Single-threaded" means one thread runs YOUR code. The waiting happens in parallel, elsewhere.
```

```slide
type: code
title: Blocking vs waiting
lang: ts
file: examples/03-blocking.ts
steps:
  - caption: "**Blocking**: a CPU loop. Every other request waits."
    code: |
      function busyFor(ms: number) {
        const end = Date.now() + ms;
        while (Date.now() < end) {} // nothing else can run
      }
      if (req.url === "/block") busyFor(5000);
  - caption: "**Waiting**: a timer, a file, a database. Others are served meanwhile."
    code: |
      import { setTimeout as sleep } from "node:timers/promises";
      import { readFile } from "node:fs/promises";

      if (req.url === "/wait") await sleep(5000);
      const text = await readFile("big.csv", "utf8"); // not readFileSync
notes: |
  Live: open /fast, /block, then /fast in three tabs. /fast hangs until /block finishes. Repeat with /wait.
```

```slide
type: diagram
title: The event loop, one turn
steps:
  - caption: "**Phases**: timers → poll (I/O) → check (setImmediate) → close, round and round."
    nodes:
      - { id: t, label: "timers", x: 0.5, y: 1.4, w: 2.2, h: 0.9, style: accent }
      - { id: p, label: "poll: I/O", x: 3.4, y: 1.4, w: 2.2, h: 0.9, style: teal }
      - { id: c, label: "check: setImmediate", x: 6.3, y: 1.4, w: 2.8, h: 0.9, style: mist }
      - { id: cl, label: "close", x: 9.8, y: 1.4, w: 1.8, h: 0.9, style: mist }
    edges:
      - [t, p]
      - [p, c]
      - [c, cl]
  - caption: "**Between every callback**: the nextTick queue and the microtasks (promises)."
    nodes:
      - { id: cb, label: "a callback", x: 0.8, y: 1.4, w: 2.4, h: 0.9, style: mist }
      - { id: nt, label: "nextTick queue", x: 3.9, y: 1.4, w: 2.6, h: 0.9, style: accent }
      - { id: mt, label: "microtasks: .then, await", x: 7.2, y: 1.4, w: 3.2, h: 0.9, style: accent }
      - { id: nx, label: "next", x: 11.0, y: 1.4, w: 1.2, h: 0.9, style: mist }
    edges:
      - [cb, nt]
      - [nt, mt]
      - [mt, nx]
notes: |
  In an ES module's top-level code, microtasks run before nextTick: example 02 shows it.
```

```slide
type: code
title: "Guess the order (example 02)"
lang: ts
file: examples/02-event-loop.ts
steps:
  - caption: "**Write down** the order before running it."
    code: |
      console.log("1. sync");
      setTimeout(() => console.log("2. setTimeout 0"), 0);
      setImmediate(() => console.log("3. setImmediate"));
      readFile(file, () => console.log("4. readFile done"));
      Promise.resolve().then(() => console.log("7. promise"));
      process.nextTick(() => console.log("8. nextTick"));
      queueMicrotask(() => console.log("9. microtask"));
      console.log("10. sync");
  - caption: "**Node.js 26, an ES module**: sync, microtasks, then the loop."
    lang: text
    file: Output
    code: |
      1, 10      synchronous code
      7, 9, 8    microtasks, then nextTick (in .cjs: 8, 7, 9)
      3, 2       not guaranteed: either order
      4          poll: the file was read
notes: |
  Collect guesses first. Most people put 2 before 3 and 8 first. The point: don't depend on these orders.
```

```slide
type: section
title: Introduction to npm
subtitle: Packages, scripts, versions and the lockfile
```

## Introduction to NPM (Node Package Manager)

**npm** is three things: the **registry** at npmjs.com (millions of packages), the **command-line tool** that comes
with Node.js, and the **`package.json`** format that describes a project.

### Start a project and add packages

```bash
mkdir shoplite-api && cd shoplite-api
npm init -y                       # writes package.json
npm pkg set type=module           # ES modules
npm install express               # a dependency: needed to run
npm install -D typescript @types/node @types/express vitest supertest @types/supertest
                                  # devDependencies: only for developing and testing
npm uninstall morgan
npm ci                            # a clean install exactly from package-lock.json (CI, servers)
```

- `node_modules/` holds the installed packages and everything *they* depend on. Never commit it, never edit it; delete
  it and `npm install` again whenever it gets strange.
- **`@types/…`** packages hold TypeScript types for packages written in JavaScript (Express is). Packages written in
  TypeScript (Mongoose, zod) bring their own.
- Install tools **per project** (`-D`) and run them with `npx tool` or a script, rather than installing globally with
  `-g`: then every developer and the CI server use the same version.

### `package.json`

```json
{
  "name": "node-session-01",
  "type": "module",
  "engines": { "node": ">=22.18" },
  "scripts": {
    "dev": "node --watch --env-file-if-exists=.env src/server.ts",
    "start": "node --env-file-if-exists=.env src/server.ts",
    "test": "vitest run",
    "check": "tsc",
    "lint": "oxlint"
  },
  "dependencies": { "express": "^5.3.0" },
  "devDependencies": { "typescript": "7.0.2", "vitest": "^5.1.2", "supertest": "^7.3.2" }
}
```

**Scripts** are the project's commands: `npm run dev`, `npm test`, `npm start` (`test` and `start` work without
`run`). In a script, the tools in `node_modules/.bin` are on the path, so `vitest` works without `npx`. Node.js also
runs scripts itself with `node --run dev`, slightly faster.

### Semantic versions

A version is **MAJOR.MINOR.PATCH**: `5.3.0`.

| Change | Means | Example |
|---|---|---|
| PATCH (5.3.**1**) | Bug fixes only | safe to update |
| MINOR (5.**4**.0) | New features, nothing breaks | safe to update |
| MAJOR (**6**.0.0) | Breaking changes | read the migration guide first |

| Range in `package.json` | Allows |
|---|---|
| `"^5.3.0"` (npm's default) | 5.3.0 up to, not including, 6.0.0 |
| `"~5.3.0"` | 5.3.x only |
| `"5.3.0"` | exactly that version |

Versions below 1.0.0 are different: `^0.10.5` only allows 0.10.x, because in 0.x a minor change may break things.

### The lockfile

`package-lock.json` records the **exact** version of every package installed, including packages of packages. Commit
it: it makes `npm ci` install the same tree on every machine, and its changes show up in code review. Update
deliberately with `npm outdated` and `npm update` (within the ranges), or `npm install express@latest` for a major.

### Safety

Every package you install can run code on your machine (install scripts) and in your server. So:

- Prefer well-known, maintained packages; look at downloads, the last release and open issues on npmjs.com.
- Run `npm audit` and fix what it finds; let **Dependabot** or **Renovate** open update pull requests.
- Watch for **typosquatting** (`expresss`, `mongose`): copy names from the official docs.
- Fewer dependencies is safer: use what Node.js has built in (`fetch`, `node:test`, `--watch`, `--env-file`,
  `crypto.randomUUID()`).

::: tip
`npx` runs a package's command without installing it into the project: `npx npm-check-updates` or
`npx http-server`. For the project's own tools, prefer devDependencies and scripts.
:::

::: ar
npm هو سجل الحزم (registry) وأداة سطر الأوامر وصيغة ملف package.json. نبدأ بـ npm init، ونثبّت ما يحتاجه التشغيل في dependencies وأدوات التطوير والاختبار في devDependencies باستخدام ‎-D. لا نرفع node_modules إلى Git. السكربتات في package.json هي أوامر المشروع: npm run dev و npm test. الإصدارات بصيغة MAJOR.MINOR.PATCH، والعلامة ^ تسمح بالتحديثات التي لا تكسر الكود. ملف package-lock.json يسجل الإصدارات الدقيقة ونرفعه إلى Git، ويثبّت npm ci منه بالضبط. كل حزمة تشغّل كوداً على جهازنا، فنختار حزماً معروفة ونشغّل npm audit ونحذر من الأسماء المزيفة، ونفضّل ما يوفره Node.js بنفسه.
:::

```slide
type: code
title: npm in five commands
lang: bash
file: Terminal
steps:
  - caption: "**Start** a project, in ES modules."
    code: |
      npm init -y
      npm pkg set type=module
  - caption: "**Install**: dependencies to run, devDependencies (-D) to develop."
    code: |
      npm install express
      npm install -D typescript @types/node @types/express vitest supertest
  - caption: "**Run** the project's scripts; **ci** installs exactly from the lockfile."
    code: |
      npm run dev
      npm test
      npm ci
notes: |
  Open package.json after each command and look at what changed.
```

```slide
type: cards
title: "Semantic versions: MAJOR.MINOR.PATCH"
cards:
  - title: "PATCH 5.3.1"
    text: "Bug fixes. Safe."
    icon: "."
  - title: "MINOR 5.4.0"
    text: "New features, nothing breaks. Safe."
    icon: "+"
    color: teal
  - title: "MAJOR 6.0.0"
    text: "Breaking changes. Read the guide."
    icon: "!"
  - title: "^5.3.0"
    text: "Up to 6.0.0; the lockfile pins the exact one."
    icon: "^"
    color: teal
notes: |
  Express 4 → 5 was a major: async errors, new path syntax. Session 2 covers what changed.
```

```slide
type: section
title: Building Your First Express Server
subtitle: An app, a route, a response
```

## Building Your First Express Server

### Why a framework

Example 01 is a server with `node:http` alone. It works, but even three routes mean comparing `req.method` and
`req.url` by hand, setting headers ourselves and stringifying JSON. Add route parameters, query strings, request bodies
and error handling, and it gets long quickly.

**Express** is a small, unopinionated framework on top of `node:http`. It adds **routing** (method + path → handler),
**middleware** (functions every request passes through: Session 2), and helpers on the request and response. It's the
most used Node.js framework by far, and **Express 5** (5.0 in 2024, 5.3 now) brought it up to date: promises and
`async` handlers just work, and the path syntax is stricter and safer.

### The smallest Express server

```ts
// examples/05-first-express.ts
import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.send("<h1>Hello from Express</h1>");
});

app.get("/api/hello", (_req, res) => {
  res.json({ message: "Hello, ShopLite!" });
});

app.listen(3005, () => console.log("http://localhost:3005"));
```

- `express()` creates the **app**.
- `app.get(path, handler)` registers a **route**. The handler receives `req` (the request: method, URL, headers,
  parameters, body) and `res` (the response we build).
- `res.send()` sends text or HTML (and picks the `Content-Type`); `res.json()` sends JSON with
  `application/json`. Every request must be answered exactly once.
- `app.listen(port)` starts the HTTP server. In Express 5, its callback receives an error if the port can't be used
  (`EADDRINUSE`: another server is already on it).

### ShopLite's first API

`code/src/` is the API this course grows. Two files keep "building the app" apart from "starting the server":

```ts
// src/app.ts: builds the app; doesn't listen
export function createApp(products: readonly Product[]) {
  const app = express();
  app.get("/api/health", (_req, res) => res.json({ status: "ok", uptime: Math.round(process.uptime()) }));
  app.get("/api/products", (req, res) => { /* every product, or ?category= */ });
  app.get("/api/products/:id", (req, res) => { /* one product, or 404 */ });
  app.use((req, res) => res.status(404).json({ message: `Cannot ${req.method} ${req.path}` }));
  return app;
}

// src/server.ts: starts it
const port = Number(process.env.PORT ?? 4000);
const app = createApp(await loadProducts());
app.listen(port, (error) => {
  if (error) throw error;
  console.log(`ShopLite API on http://localhost:${port}/api/products`);
});
```

The products are read from `data/products.json` once, at start-up, with top-level `await`. Session 3 moves them into
MongoDB.

### Testing it with supertest

Because `createApp` doesn't open a port, a test can send it requests directly. **supertest** builds real HTTP
requests and checks the responses; **Vitest** runs the tests (the React course used it; Session 4 also runs the API's
tests with Jest):

```ts
// src/app.test.ts
import request from "supertest";
import { createApp } from "./app.ts";
import { loadProducts } from "./products.ts";

const app = createApp(await loadProducts());

it("returns one product, or a JSON 404", async () => {
  expect((await request(app).get("/api/products/lamp")).body.name).toBe("Arc LED desk lamp");
  const missing = await request(app).get("/api/products/sofa");
  expect(missing.status).toBe(404);
  expect(missing.body.message).toMatch(/sofa/);
});
```

`npm test` runs every test; `npm run test:watch` keeps them running while you work.

::: tip
Other Node.js frameworks: **Fastify** (faster, with schemas built in), **NestJS** (structured like Angular, with
decorators and dependency injection), **Hono** (small, runs on Node.js, Bun, Deno and edge platforms) and **Koa**
(by Express's original authors). What students learn about routes, middleware and status codes carries over to all of
them.
:::

::: ar
مثال 01 خادم مبني بـ node:http وحده، ويصبح طويلاً بسرعة مع كل مسار. Express إطار عمل صغير فوق node:http يضيف التوجيه (routing) والـ middleware ودوال مساعدة. ننشئ التطبيق بـ express()، ونسجل المسارات بـ app.get، ونجيب بـ res.send أو res.json مرة واحدة لكل طلب، ونشغّل الخادم بـ app.listen. نفصل بناء التطبيق (app.ts) عن تشغيله (server.ts) حتى نختبره بـ supertest دون فتح منفذ. الإصدار 5 من Express يدعم الدوال غير المتزامنة (async) ويستخدم صيغة مسارات أكثر صرامة وأماناً.
:::

```slide
type: compare
title: node:http, or Express?
left:
  label: "node:http"
  color: accent
  title: Everything by hand
  items:
    - "Compare req.method and req.url yourself"
    - "Set headers, stringify JSON"
    - "Parse params, query and body yourself"
right:
  label: "Express 5"
  color: teal
  title: Routes, middleware, helpers
  items:
    - "app.get(\"/api/products/:id\", …)"
    - "res.json(), res.status(404)"
    - "async handlers just work"
notes: |
  Show example 01 next to example 05: same result, half the code, and it scales.
```

```slide
type: code
title: ShopLite's first API
lang: ts
file: src/app.ts
steps:
  - caption: "**createApp** builds the app; it doesn't listen."
    code: |
      import express from "express";

      export function createApp(products: readonly Product[]) {
        const app = express();
        app.get("/api/health", (_req, res) => {
          res.json({ status: "ok", uptime: Math.round(process.uptime()) });
        });
        // …routes
        return app;
      }
  - caption: "**server.ts** starts it, on the port from the environment."
    file: src/server.ts
    code: |
      const port = Number(process.env.PORT ?? 4000);
      const app = createApp(await loadProducts());

      app.listen(port, (error) => {
        if (error) throw error; // EADDRINUSE: the port is taken
        console.log(`ShopLite API on http://localhost:${port}/api/products`);
      });
  - caption: "**supertest** sends it requests in a test, without a port."
    file: src/app.test.ts
    code: |
      import request from "supertest";

      const app = createApp(await loadProducts());

      it("returns one product", async () => {
        const res = await request(app).get("/api/products/lamp");
        expect(res.status).toBe(200);
        expect(res.body.name).toBe("Arc LED desk lamp");
      });
notes: |
  npm run dev, open /api/products in the browser, then npm test. The same app, used two ways.
```

```slide
type: section
title: Basic Routing in Express
subtitle: Methods, paths, parameters and status codes
```

## Basic Routing in Express

### A route is a method and a path

```ts
app.get("/api/notes", handler);        // read
app.post("/api/notes", handler);       // create
app.put("/api/notes/:id", handler);    // replace
app.patch("/api/notes/:id", handler);  // change some fields
app.delete("/api/notes/:id", handler); // remove
app.all("/api/ping", handler);         // any method
```

Express tries routes **in the order they were added**; the first whose method and path match answers. That's why the
"not found" handler (`app.use((req, res) => …)` with no path) goes **last**: it matches everything that's left.
Order matters between routes too: `/api/products/featured` must come *before* `/api/products/:id`, or `:id` catches
`"featured"`.

### Route parameters: part of the path

```ts
// GET /api/notes/2  →  req.params.id === "2"
app.get("/api/notes/:id", (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return void res.status(404).json({ message: "No such note" });
  res.json(note);
});
```

Parameters are always **strings**: convert them (`Number(…)`), and treat a value that doesn't convert as "not found"
or "bad request". `return void res.…` answers and leaves the handler in one line (the handler's return value is
ignored; `void` keeps TypeScript happy).

Express 5's path syntax:

| Path | Matches | `req.params` |
|---|---|---|
| `/api/products/:id` | `/api/products/lamp` | `{ id: "lamp" }` |
| `/api/products/:id/reviews/:reviewId` | `/api/products/lamp/reviews/7` | `{ id: "lamp", reviewId: "7" }` |
| `/files/*splat` | `/files/manuals/lamp.pdf` | `{ splat: ["manuals", "lamp.pdf"] }` |
| `/api/products{/:category}` | `/api/products` and `/api/products/audio` | `{}` or `{ category: "audio" }` |

### Query strings: options after `?`

```ts
// GET /api/search?q=lamp&page=2  →  req.query = { q: "lamp", page: "2" }
app.get("/api/search", (req, res) => {
  const q = String(req.query.q ?? "").toLowerCase();
  res.json(notes.filter((n) => n.text.toLowerCase().includes(q)));
});
```

Use **parameters** to identify *which resource* (`/products/lamp`), and **query strings** for *options* on a list:
filtering, sorting, searching, pages (`/products?category=audio&sort=price`). Query values are strings, may be missing,
and may even be arrays (`?tag=a&tag=b`), so check their type before using them. Session 2 validates them properly.

### Request bodies

`POST`, `PUT` and `PATCH` send data in the **body**, usually as JSON. Express doesn't read bodies until you add the
`express.json()` middleware (Session 2 explains middleware); then the parsed object is in `req.body`:

```ts
app.use(express.json());

app.post("/api/notes", (req, res) => {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  if (!text) return void res.status(400).json({ message: "text is required" });
  const note = { id: nextId++, text };
  notes.push(note);
  res.status(201).location(`/api/notes/${note.id}`).json(note);
});
```

Never trust a body: anything can arrive (a missing field, a number instead of a string, extra fields). Check it, and
answer **400** with a helpful message when it's wrong.

### Responses and status codes

| Helper | Does |
|---|---|
| `res.json(data)` | Sends JSON (status 200 unless set) |
| `res.status(201).json(data)` | Sets the status first; `status()` returns `res`, so calls chain |
| `res.sendStatus(204)` | Status only, no body |
| `res.send("text")` | Text, HTML or a Buffer |
| `res.redirect(301, "/new")` | Tells the client to go elsewhere |
| `res.location(url)`, `res.set(name, value)` | Headers |
| `res.attachment("file.json")` | Makes the browser download the response |

The status codes an API uses most:

| Code | Name | When |
|---|---|---|
| **200** | OK | It worked; here's the data |
| **201** | Created | A new resource was created (with a `Location` header) |
| **204** | No Content | It worked; nothing to send back (often after `DELETE`) |
| 301 / 302 | Moved | Go to another URL |
| **400** | Bad Request | The request is wrong: missing or invalid data |
| **401** | Unauthorized | Not signed in (Session 4) |
| **403** | Forbidden | Signed in, but not allowed (Session 4) |
| **404** | Not Found | No such resource or route |
| **409** | Conflict | It clashes with the current state: an email already used, stock ran out |
| **500** | Internal Server Error | A bug or failure on the server (Session 2 handles them) |

### One answer per request

Every request must get exactly one response. Two classic bugs:

```ts
app.get("/api/notes/:id", (req, res) => {
  if (!note) res.status(404).json({ message: "No such note" }); // forgot return…
  res.json(note); // …so this runs too: "Cannot set headers after they are sent"
});

app.get("/api/slow", (req, res) => {
  if (Math.random() > 0.5) res.json({ ok: true }); // otherwise nothing is sent: the request hangs
});
```

::: deprecated Express 4 path patterns (`*`, `?`, `+`, regular expressions in strings) → Express 5's path syntax
#### What it is
Express 4 accepted path strings full of special characters: `app.get("*", …)` for "everything",
`"/products/:id?"` for an optional parameter, `"/ab+cd"` and `"/ab(cd)?e"`, and parameters with inline regular
expressions like `"/:id(\\d+)"`.

#### Why it's deprecated
Those strings were turned into regular expressions, and some patterns could be made to take a very long time to match
(a denial-of-service attack, ReDoS). They were also hard to read. Express 5 upgraded its path matcher
(path-to-regexp 8) and removed the risky syntax.

#### What replaced it
Named wildcards (`/*splat`, or `/{*splat}` to include the root), braces for optional parts (`/products{/:category}`),
and validation in code instead of inside the path (check `req.params.id` with a schema: Session 2). For "every other
route", use `app.use(handler)` with no path. Other Express 5 changes: `req.query` is read-only, `res.send(404)` no longer sets
the status, and rejected promises in handlers reach the error handler automatically.

#### When you'll still see it
In Express 4 apps and older tutorials (`app.get("*", …)` is everywhere). Express 4 still gets security fixes, but new
projects use 5.
:::

::: task Task 01: hello API
In `tasks/01-hello-api/app.ts`, add four routes and a JSON 404: `GET /api/hello`, `GET /api/hello/:name`, a `?lang=ar`
option for both, and `GET /api/time`. Run `npm run task tasks/01-hello-api` until its 5 tests pass.
:::

::: solution
```ts
const greet = (name: string, lang: unknown) => ({ message: lang === "ar" ? `أهلاً، ${name}!` : `Hello, ${name}!` });

app.get("/api/hello", (req, res) => res.json(greet("ShopLite", req.query.lang)));
app.get("/api/hello/:name", (req, res) => res.json(greet(req.params.name, req.query.lang)));
app.get("/api/time", (_req, res) => res.json({ now: new Date().toISOString() }));
app.use((req, res) => res.status(404).json({ message: `Cannot ${req.method} ${req.path}` }));
```

One small function builds both messages, so the two routes can't drift apart. Express decodes `%20` in parameters,
so `/api/hello/omar%20fathy` greets "omar fathy".
:::

::: task Task 02: the catalogue
In `tasks/02-catalogue/app.ts`, serve the catalogue from `data/products.json`: the list, filtered by `?category=`
(any case) and `?maxPrice=` (400 if it isn't a number), one product with a 404 message, and `GET /api/categories` with
each category's product count, sorted by name. `npm run task tasks/02-catalogue` runs its 5 tests.
:::

::: solution
```ts
app.get("/api/products", (req, res) => {
  const { category, maxPrice } = req.query;
  let list = products;
  if (typeof category === "string" && category !== "")
    list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  if (maxPrice !== undefined) {
    const max = Number(maxPrice);
    if (!Number.isFinite(max)) return void res.status(400).json({ message: "maxPrice must be a number" });
    list = list.filter((p) => p.price <= max);
  }
  res.json(list);
});

app.get("/api/categories", (_req, res) => {
  const counts = new Map<string, number>();
  for (const p of products) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  res.json([...counts].map(([name, count]) => ({ name, count })).toSorted((a, b) => a.name.localeCompare(b.name)));
});
```

`Number("cheap")` is `NaN` and `Number.isFinite(NaN)` is false, so one check covers every bad value. `import products
from "../../data/products.json" with { type: "json" }` reads the file once, when the module loads.
:::

::: ar
المسار (route) طريقة HTTP مع مسار: get للقراءة و post للإنشاء و put و patch للتعديل و delete للحذف. يجرّب Express المسارات بترتيب إضافتها، لذلك يأتي معالج "غير موجود" في النهاية. المعاملات (params) جزء من المسار وتحدد أي مورد نريد، وهي نصوص دائماً، أما سلسلة الاستعلام (query string) بعد علامة ؟ فهي خيارات على القائمة مثل التصفية والترتيب. جسم الطلب (body) يُقرأ بـ express.json ولا نثق به أبداً. نختار رمز الحالة المناسب: 200 و201 و204 للنجاح، و400 و404 و409 لأخطاء الطلب، و500 لأخطاء الخادم. كل طلب يجب أن يحصل على إجابة واحدة فقط. صيغة المسارات في Express 5 تستخدم ‎*splat والأقواس { } بدل الرموز القديمة.
:::

```slide
type: code
title: Routes, parameters and query strings
lang: ts
file: examples/06-routing.ts
steps:
  - caption: "**Method + path**: tried in order, the first match answers."
    code: |
      app.get("/api/notes", (_req, res) => res.json(notes));
      app.post("/api/notes", createNote);
      app.delete("/api/notes/:id", deleteNote);
      // last: everything else
      app.use((req, res) => res.status(404).json({ message: `Cannot ${req.method} ${req.path}` }));
  - caption: "**Parameters** identify a resource; always strings."
    code: |
      // GET /api/notes/2
      app.get("/api/notes/:id", (req, res) => {
        const note = notes.find((n) => n.id === Number(req.params.id));
        if (!note) return void res.status(404).json({ message: "No such note" });
        res.json(note);
      });
  - caption: "**Query strings** are options on a list."
    code: |
      // GET /api/search?q=lamp
      app.get("/api/search", (req, res) => {
        const q = String(req.query.q ?? "").toLowerCase();
        res.json(notes.filter((n) => n.text.toLowerCase().includes(q)));
      });
notes: |
  Run example 06 and send each request in requests.http. Then move app.use(404) to the top and watch every route break.
```

```slide
type: code
title: Create with POST, answer with the right status
lang: ts
file: examples/06-routing.ts
steps:
  - caption: "**Read the body** with express.json(), and **never trust it**."
    code: |
      app.use(express.json());

      app.post("/api/notes", (req, res) => {
        const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
        if (!text) return void res.status(400).json({ message: "text is required" });
        // …
      });
  - caption: "**201 Created**, with where to find it."
    code: |
      const note = { id: nextId++, text };
      notes.push(note);
      res.status(201).location(`/api/notes/${note.id}`).json(note);
  - caption: "**Express 5 paths**: named wildcards and optional parts."
    code: |
      app.get("/files/*splat", (req, res) => res.json({ path: req.params.splat }));
      app.get("/api/products{/:category}", (req, res) =>
        res.json({ category: req.params.category ?? "all" }));
notes: |
  Send the empty-text request: 400 with a message the React app could show next to the field.
```

```slide
type: cards
title: Status codes an API uses most
cards:
  - title: "200 · 201 · 204"
    text: "OK; Created (+ Location); No Content."
    icon: "2xx"
    color: teal
  - title: "400 · 404 · 409"
    text: "Bad data; no such thing; conflicts with the state."
    icon: "4xx"
  - title: "401 · 403"
    text: "Not signed in; not allowed (Session 4)."
    icon: "🔒"
    color: teal
  - title: "500"
    text: "The server failed: never the client's fault."
    icon: "5xx"
notes: |
  Ask: a customer orders 3 lamps but only 1 is left. Which code? (409: it conflicts with the current stock.)
```

```slide
type: lab
label: Task
title: "Task 01: hello API"
goal: Routes, a parameter, a query string and a JSON 404.
tasks:
  - "Open `code/tasks/01-hello-api/app.ts`"
  - "GET /api/hello and GET /api/hello/:name"
  - "?lang=ar for both: one function builds the message"
  - "GET /api/time and the JSON 404"
  - "npm run task tasks/01-hello-api"
starter: code/tasks/01-hello-api/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  Solution in solutions/01-hello-api/. Ask who wrote the greeting twice, then refactor together.
```

```slide
type: lab
label: Task
title: "Task 02: the catalogue"
goal: Filters with validation, a 404 with a message, categories with counts.
tasks:
  - "Open `code/tasks/02-catalogue/app.ts`"
  - "GET /api/products with ?category= and ?maxPrice="
  - "400 when maxPrice isn't a number"
  - "GET /api/products/:id with a 404 message"
  - "GET /api/categories, sorted; npm run task tasks/02-catalogue"
starter: code/tasks/02-catalogue/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  The data comes from an import with { type: "json" }. Solution in solutions/02-catalogue/.
```

```slide
type: lab
label: Homework
title: "Homework one: the delivery API"
goal: ShopLite's delivery rules, served by the API.
tasks:
  - "Open `code/assignments/homework-one/app.ts`"
  - "GET /api/governorates: all 27, with days and fee"
  - "GET /api/delivery?governorate=&subtotal="
  - "400 for an unknown governorate or a bad subtotal"
  - "npm run task assignments/homework-one"
starter: code/assignments/homework-one/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  It imports src/lib/delivery.ts: the same rules the React shop uses. One source of truth, two places.
```

## Homework One

In `code/assignments/homework-one/`, build ShopLite's **delivery API** on the shop's own rules
(`src/lib/delivery.ts`, the same file the React app uses):

1. `GET /api/governorates` returns all 27 governorates, in order, each as `{ name, days, fee }` (the fee below the
   free-delivery threshold: 60 or 85 EGP).
2. `GET /api/delivery?governorate=Cairo&subtotal=900` returns `{ governorate, subtotal, fee, days, free }`. The
   subtotal is optional (0 when missing).
3. An unknown governorate answers **400** `{ message: "Unknown governorate: <name>" }`; a subtotal that isn't a whole
   number of 0 or more answers **400** with `"subtotal must be a whole number of pounds, 0 or more"`.
4. Everything else gets a JSON 404.

`npm run task assignments/homework-one` runs its 5 tests. Bonus: add `GET /api/delivery/:governorate` as a shortcut
for a subtotal of 0, and say in a comment which of the two URLs you'd keep in a real API, and why.

::: mistakes
- Forgetting `return` after sending an error, so a second response is attempted ("Cannot set headers after they are
  sent"), or not answering at all on some path, so the request hangs.
- Putting the catch-all 404 handler before the routes, or `/:id` before a fixed path like `/featured`.
- Treating `req.params` and `req.query` values as numbers or as always present; they're strings, possibly missing.
- Using `readFileSync` or a long loop inside a request handler, which blocks every other request.
- Answering errors with status 200 and an `{ error }` body, or with Express's default HTML 404 page in a JSON API.
- `res.send(404)` instead of `res.status(404).json(…)`: Express 4 treated the number as a status, Express 5 sends the
  text "404" with status 200.
- Writing `require()` in an ES module, or imports without the `.ts` extension when Node.js runs TypeScript.
- Using `enum` or parameter properties, which Node.js can't strip (`erasableSyntaxOnly` catches them).
- Committing `node_modules/` or `.env`, or not committing `package-lock.json`.
- Installing tools globally, so the project only works on one machine.
- Building the app and starting the server in one file, so tests can't import the app without opening a port.
:::

::: discussion
1. ShopLite's delivery rules now run in the React app *and* in the API. Which copy should the shop trust when an order
   is placed, and why?
2. A colleague says Node.js can't be fast because it has only one thread. How would you answer, and when are they
   right?
3. A product photo upload must be resized to three sizes. Where should that work happen in a Node.js API?
4. Which is better for a list of a category's products: `/api/categories/audio/products` or
   `/api/products?category=audio`? Does it matter?
5. Why does the course use `^` ranges in `package.json` *and* commit a lockfile? What would go wrong with only one of
   them?
6. What would you check before adding a package with 40 downloads a week to ShopLite's API?
:::

::: quiz
1. What does Node.js add to V8, and what does it leave out compared with a browser?
2. Which Node.js versions should a server run, and which version is the Active LTS in December 2026?
3. What does "type stripping" do, and why can't Node.js run a file with an `enum`?
4. What are V8 and libuv responsible for?
5. Why is `readFileSync` acceptable at start-up but not inside a request handler?
6. Name the main phases of the event loop, in order.
7. When do promise callbacks run compared with `setTimeout(…, 0)`?
8. What happens to other requests while one handler runs a 5-second CPU loop?
9. What's the difference between `dependencies` and `devDependencies`?
10. What does `^5.3.0` allow, and what does the lockfile add?
11. What's the difference between `npm install` and `npm ci`?
12. Why does `createApp` return the app instead of calling `listen` itself?
13. What's the difference between `res.send` and `res.json`?
14. In what order does Express try routes, and where must the 404 handler go?
15. When would you use a route parameter and when a query string?
16. Which status code fits: a new product was created; a product doesn't exist; the request body is missing a field?
17. Why is `req.params.id` never a number?
18. What does `/files/*splat` match in Express 5, and what was the Express 4 equivalent?
:::

::: answers
1. Access to files, the network, processes and the OS (fs, http, crypto…) and a module system; it has no `window`, `document` or DOM.
2. Even-numbered LTS versions; Node.js 26 (LTS since October 2026).
3. It removes the type annotations and runs the remaining JavaScript; an `enum` generates code, so it can't simply be erased.
4. V8 runs the JavaScript on one thread; libuv runs the event loop, talks to the OS's async I/O and keeps a thread pool.
5. At start-up nothing else is waiting; in a handler it blocks the one thread, so every other request waits for the file.
6. timers, (pending callbacks), poll, check, close callbacks.
7. As soon as the current code finishes (microtasks), before any timer.
8. They wait until the loop ends, even if they need no work.
9. `dependencies` are needed to run the app; `devDependencies` only to develop, build and test it.
10. Any 5.x version from 5.3.0 up (not 6.0.0); the lockfile records the exact versions installed, so every machine gets the same tree.
11. `npm install` resolves versions within the ranges and may update the lockfile; `npm ci` installs exactly what the lockfile says and fails if it doesn't match.
12. So tests can import the app and send it requests (supertest) without opening a port, and the server file only starts it.
13. `res.send` sends text, HTML or a Buffer and guesses the type; `res.json` serialises a value as JSON with `application/json`.
14. In the order they were added; the 404 handler (`app.use` with no path) goes last.
15. A parameter for which resource (`/products/lamp`); a query string for options on a list (`?category=audio&sort=price`).
16. 201 Created; 404 Not Found; 400 Bad Request.
17. It's part of the URL, which is text; convert it and handle values that don't convert.
18. Any path below `/files/`, with the segments in `req.params.splat` as an array; in Express 4, `/files/*` with `req.params[0]`.
:::

```slide
type: quiz
question: "In an ES module, what prints first after the synchronous code: Promise.then, setTimeout 0 or setImmediate?"
options:
  - "setTimeout 0"
  - "Promise.then"
  - "setImmediate"
  - "It's random"
answer: 1
explain: "Promise callbacks are microtasks: they run as soon as the current code finishes, before the event loop's phases."
```

```slide
type: quiz
question: "One request runs a 5-second CPU loop. What happens to a request that arrives meanwhile?"
options:
  - "It runs on another thread"
  - "It waits until the loop finishes"
  - "It fails at once with 503"
  - "Node.js pauses the loop to answer it"
answer: 1
explain: "Your JavaScript runs on one thread. CPU work blocks everything: move it to a worker or a queue."
```

```slide
type: quiz
question: "A route answers 404 and then res.json(note) runs too. What do you see?"
options:
  - "The client gets both responses"
  - "Error: Cannot set headers after they are sent"
  - "The second one is silently ignored"
  - "Express sends 500"
answer: 1
explain: "A request gets exactly one response. Use return after sending an error."
```

```slide
type: quiz
question: "Which status code for a POST that created a product?"
options:
  - "200 OK"
  - "201 Created"
  - "204 No Content"
  - "202 Accepted"
answer: 1
explain: "201 Created, ideally with a Location header pointing at the new product."
```

```slide
type: recap
items:
  - "Node.js: V8 + libuv, no DOM; run the even-numbered LTS (26)"
  - "Node.js runs .ts directly; tsc only checks; erasable TypeScript only"
  - "One JavaScript thread: never block it; synchronous code, then microtasks, then the loop"
  - "npm: dependencies vs devDependencies, scripts, ^ ranges, commit the lockfile"
  - "Express: createApp for tests, app.listen in server.ts; supertest"
  - "Routes in order; params for which, query for options; the right status, once"
notes: |
  Next session: middleware, the functions every request passes through, and handling errors properly.
```
