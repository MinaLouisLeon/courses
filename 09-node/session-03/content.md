---
track: React Track
course: "Introduction to Backend: Node.js + Express"
courseShort: NE
courseNo: "09"
session: 3
title: Integrating with Databases
subtitle: ShopLite's catalogue moves into MongoDB, with Mongoose models, CRUD and errors the API can explain
glyph: "{n}"
version: "1.0"
objectives:
  - Explain what a database adds to an API, and compare document databases (MongoDB) with relational ones (SQL)
  - Install or rent a MongoDB, connect to it from Node.js with Mongoose, and keep the connection healthy
  - Design schemas with types, required fields, defaults, validators, indexes, virtuals, methods and statics
  - Create, read, update and delete documents, with filters, projections, sorting, pages and atomic updates
  - Model relationships by embedding or referencing, and use populate and aggregations
  - Turn validation errors, malformed ids, duplicates and outages into the right HTTP answers, and test with an in-memory MongoDB
prerequisites:
  - "Sessions 1–2: Express routes, middleware, zod, HttpError and the error handler"
  - "MongoDB Community Server and Compass installed (see code/README.md), or a free Atlas cluster"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: `npm install`, `cp .env.example .env`, `npm run seed`, then `npm run dev`"
  - "`code/examples/`: six examples (`npm run example 01` to `06`), on your MongoDB or an in-memory one"
  - "`code/tasks/` and `code/solutions/`: the Coupon model; the coupons API"
  - "`code/assignments/homework-three/`: orders with stock taken atomically"
outline:
  - Introduction to Databases and Node.js
  - Connecting to a MongoDB Database using Mongoose
  - Creating Models and Schemas with Mongoose
  - Performing CRUD Operations (Create, Read, Update, Delete)
  - Handling Database Errors and Validation
flow:
  - "Why a database; documents vs tables; MongoDB's vocabulary; Compass and mongosh"
  - "Installing or Atlas; connection strings; mongoose.connect; events; shutdown; example 01 and 02"
  - "Schemas, types, validators, indexes, virtuals, methods, statics, toJSON; example 03; task 01"
  - "Create, read (filters, projection, sort, pages), update, delete; relationships; aggregations; examples 04 and 05"
  - "ValidationError, CastError, E11000, outages; error mapping; atomic updates; testing; example 06; task 02; homework three"
titleNotes: |
  Until now ShopLite's products lived in a JSON file and changes vanished when the server restarted. Today they move
  into MongoDB: data that survives restarts, is shared by every server process, can be searched and counted quickly,
  and is checked by rules in one place.
agendaNotes: |
  Five outline topics. Students need a working MongoDB for the second topic: check installs at the start, and point
  anyone stuck at Atlas (code/README.md). The examples fall back to an in-memory MongoDB, so nobody is blocked.
---

# Integrating with Databases

Session 2's API keeps the catalogue in an array in memory. That's fine for learning routes, but a shop can't work that
way: restart the server and every change is gone; run two copies of the API (for more traffic or a safe deploy) and
each has its own, different catalogue; and an order and a stock change can't be made reliably together.

A **database** fixes all three. Today ShopLite's products move into **MongoDB**, a document database, through
**Mongoose**, the library most Node.js projects use to talk to it. The routes from Session 2 barely change; what
changes is where the data lives and who enforces its rules.

::: ar
في الجلسة الثانية كان الكتالوج مصفوفة في الذاكرة: إعادة تشغيل الخادم تمحو كل التعديلات، وكل نسخة من الـ API لها بياناتها الخاصة، ولا يمكن تنفيذ الطلب وتعديل المخزون معاً بشكل موثوق. قاعدة البيانات تحل هذه المشكلات. ننقل اليوم منتجات ShopLite إلى MongoDB، وهي قاعدة بيانات للمستندات، عبر مكتبة Mongoose الأكثر استخداماً في Node.js. المسارات تبقى تقريباً كما هي، والذي يتغير هو مكان البيانات ومن يفرض قواعدها.
:::

```slide
type: section
title: Databases and Node.js
subtitle: Why, which kind, and MongoDB's words
```

## Introduction to Databases and Node.js

### What a database gives an API

| Need | Without a database | With one |
|---|---|---|
| Data survives a restart or a crash | lost | stored on disk, with a journal |
| Several API processes share data | each has its own copy | one source of truth |
| Search, filter, sort, count quickly | load everything, loop | indexes |
| Rules (required fields, unique ids) | in every route | in the schema and indexes |
| Changes that must happen together | hope | atomic operations, transactions |
| Backups, users, permissions | none | built in, or the host does it |

### Two families

| | Relational (SQL) | Document (NoSQL) |
|---|---|---|
| Examples | PostgreSQL, MySQL, SQL Server, SQLite | **MongoDB**, Firestore, CouchDB, DynamoDB |
| Data | **Tables** of rows and columns; every row has the same columns | **Collections** of documents: JSON-like objects that can nest arrays and objects |
| Structure | A schema in the database (`CREATE TABLE`), changed with migrations | Flexible in the database; the application (Mongoose) defines the shape |
| Relationships | Foreign keys and `JOIN`s | Embed related data in the document, or reference it by id |
| Query language | SQL | Methods and JSON filters: `find({ price: { $lt: 700 } })` |
| Strong at | Data with many relationships, complex reports, strict consistency | Data read and written as whole objects, changing shapes, scaling out |

Both families are excellent and both are used for shops. ShopLite uses MongoDB because a product (with its specs) and an
order (with its lines and address) are naturally *documents*: read and written as one object, in the JSON shape the API
already sends.

### MongoDB's vocabulary

```text
MongoDB server (mongod, port 27017)
└─ database: shoplite
   ├─ collection: products
   │  └─ document: { _id: ObjectId("6b2d…"), slug: "lamp", name: "Arc LED desk lamp", price: 650,
   │                 specs: { Light: "2700–6500 K", Power: "12 W" }, createdAt: ISODate("…") }
   └─ collection: orders
```

- A **document** is stored as **BSON** (binary JSON), which adds types JSON lacks: dates, `ObjectId`, 64-bit numbers,
  decimals, binary data.
- Every document has an **`_id`**, unique in its collection. By default it's an **ObjectId**: 12 bytes, written as 24
  hex characters, which includes the time it was created, so ids sort by creation time.
- Collections and databases are created the first time something is written to them.

### The tools

- **mongod**: the database server. **mongosh**: the shell (`use shoplite`, `db.products.find({ price: { $lt: 700 } })`).
- **MongoDB Compass**: a desktop app to browse collections, run queries, see indexes and the schema of real data.
- **MongoDB Atlas**: MongoDB as a hosted service, with a free tier, backups and monitoring. What ShopLite will use
  in production (Session 4).
- **Drivers**: the official `mongodb` package for Node.js. **Mongoose** is built on top of it.

### How Node.js talks to a database

The database is another program, reached over the network (even on your own machine). Every query is **I/O**: the
driver sends it and Node.js carries on serving other requests until the answer arrives. That's exactly the
non-blocking work Node.js is good at (Session 1). The driver keeps a **connection pool** (100 connections by default)
so many queries can be in flight at once.

| Layer | Package | You write |
|---|---|---|
| Driver | `mongodb` | `db.collection("products").find({ price: { $lt: 700 } }).toArray()` |
| ODM (object-document mapper) | `mongoose` | `Product.find({ price: { $lt: 700 } })`, with a schema, validation, casting, defaults, hooks |

For SQL databases the equivalents are drivers (`pg`, `mysql2`), query builders (Kysely, Drizzle) and ORMs (Prisma,
TypeORM, Sequelize).

::: ar
تضيف قاعدة البيانات إلى الـ API حفظ البيانات بعد إعادة التشغيل، ومصدراً واحداً تتشاركه كل النسخ، وفهارس للبحث والعد السريع، وقواعد في مكان واحد، وعمليات ذرية (atomic). هناك عائلتان: العلائقية (SQL) مثل PostgreSQL بجداول وصفوف وعلاقات JOIN، وقواعد المستندات (NoSQL) مثل MongoDB بمجموعات (collections) من المستندات الشبيهة بـ JSON. نختار MongoDB لأن المنتج والطلب يُقرآن ويُكتبان ككائن واحد. لكل مستند ‎_id فريد من نوع ObjectId يتضمن وقت الإنشاء. الأدوات: الخادم mongod والصدفة mongosh وتطبيق Compass والخدمة السحابية Atlas. كل استعلام عملية إدخال وإخراج غير حاجبة، و Mongoose طبقة فوق الـ driver الرسمي تضيف المخطط والتحقق.
:::

```slide
type: compare
title: Two families of databases
left:
  label: "Relational (SQL)"
  color: accent
  title: Tables, rows, JOINs
  items:
    - "PostgreSQL, MySQL, SQLite"
    - "Schema in the database, migrations"
    - "Many relationships, complex reports"
right:
  label: "Documents (MongoDB)"
  color: teal
  title: Collections of JSON-like documents
  items:
    - "A product with its specs is one document"
    - "Shape defined by the app (Mongoose)"
    - "Embed or reference; scales out"
notes: |
  Neither is "better". Ask: which ShopLite data has the most relationships? (Orders ↔ products ↔ customers.)
```

```slide
type: diagram
title: MongoDB's words
steps:
  - caption: "A **server** holds **databases**, which hold **collections** of **documents**."
    nodes:
      - { id: s, label: "mongod :27017", x: 0.3, y: 1.4, w: 2.4, h: 0.9, style: mist }
      - { id: d, label: "database: shoplite", x: 3.1, y: 1.4, w: 2.8, h: 0.9, style: mist }
      - { id: c, label: "collection: products", x: 6.3, y: 1.4, w: 3.0, h: 0.9, style: accent }
      - { id: doc, label: "{ _id, slug, price… }", x: 9.7, y: 1.4, w: 2.5, h: 0.9, style: teal }
    edges:
      - [s, d]
      - [d, c]
      - [c, doc]
  - caption: "**Your code** → **Mongoose** (schema, validation) → the **driver** (pool) → the server."
    nodes:
      - { id: r, label: "route", x: 0.5, y: 1.4, w: 2.0, h: 0.9, style: mist }
      - { id: m, label: "Mongoose: Product.find()", x: 2.9, y: 1.4, w: 3.6, h: 0.9, style: accent }
      - { id: dr, label: "mongodb driver", x: 6.9, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: sv, label: "MongoDB", x: 9.9, y: 1.4, w: 2.2, h: 0.9, style: teal }
    edges:
      - [r, m]
      - [m, dr]
      - [dr, sv]
notes: |
  Open Compass on shoplite.products after npm run seed: the documents look like products.json, plus _id and dates.
```

```slide
type: section
title: Connecting with Mongoose
subtitle: A connection string, a pool, events, and a clean shutdown
```

## Connecting to a MongoDB Database using Mongoose

### Where's your MongoDB?

| Option | Connection string | Notes |
|---|---|---|
| **Local install** (MongoDB Community 9.0) | `mongodb://127.0.0.1:27017/shoplite` | Fast, works offline. Use `127.0.0.1`, not `localhost`: Node.js may try IPv6 (`::1`) first, where MongoDB isn't listening |
| **Atlas** free cluster | `mongodb+srv://user:password@cluster0.xxxx.mongodb.net/shoplite` | Allow your IP in Network Access; the password must be URL-encoded if it has symbols |
| **In-memory** (mongodb-memory-server) | made up at run time | For tests: a fresh database per test file |

The connection string's path (`/shoplite`) is the database name. It's a **secret** when it contains a password, so it
lives in `.env` as `MONGODB_URI` and never in the code or the repository.

### Connect once, at start-up

```ts
// src/db.ts
import mongoose from "mongoose";

export async function connect(uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/shoplite") {
  mongoose.set("strictQuery", true);           // ignore filter fields that aren't in the schema
  mongoose.connection.on("connected", () => console.log(`MongoDB connected: ${mongoose.connection.name}`));
  mongoose.connection.on("disconnected", () => console.log("MongoDB disconnected"));
  mongoose.connection.on("error", (error) => console.error("MongoDB error:", error.message));
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 }); // give up after 5 s, not 30
}
```

```ts
// src/server.ts
await connect(); // fail fast: don't accept requests until the database answers
const server = createApp().listen(port);
```

- `mongoose.connect()` opens a **pool** of connections, shared by every model in the app. Call it **once**, not in
  each route.
- Until the first connection is ready, Mongoose **buffers** queries (waits up to 10 s), so models can be used
  immediately. If the database never answers, queries fail with a timeout.
- `mongoose.connection.readyState` is `1` when connected; ShopLite's health check reports it, so the hosting platform
  knows when the API can't reach its database.

### Shut down cleanly

When the platform restarts the API (a deploy, a scale-down) it sends `SIGTERM`; Ctrl+C sends `SIGINT`. Stop accepting
new requests, let the current ones finish, then close the database:

```ts
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  });
}
```

### Seeding

`npm run seed` (`src/seed.ts`) empties the products collection and inserts `data/products.json`, mapping the JSON's
`id` to the model's `slug`. Every developer gets the same starting data in one command, and tests reuse the same
function.

### The driver underneath

Example 02 uses the official driver directly, without Mongoose: `collection.insertOne()`, `find()`,
`updateOne({ $inc })`. It works, but nothing stops it storing `price: "900"` (a string) next to `price: 650`: MongoDB
itself doesn't care what's in a document. That's the job Mongoose's schemas do.

::: deprecated `useNewUrlParser`, `useUnifiedTopology`, `useCreateIndex`, `useFindAndModify` → no connection options
#### What it is
Mongoose 5 tutorials connect with
`mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true, useCreateIndex: true, useFindAndModify: false })`
to switch on the driver's newer behaviour and silence warnings.

#### Why it's deprecated
Those were temporary switches while the driver changed. Since Mongoose 6 the new behaviour is the only behaviour, and
passing the options is an error in recent versions.

#### What replaced it
`await mongoose.connect(uri)`, with only the options you actually want to tune: `serverSelectionTimeoutMS`,
`maxPoolSize`, `dbName`.

#### When you'll still see it
In almost every Mongoose tutorial written before 2022. Delete the options.
:::

::: ar
يمكن تشغيل MongoDB محلياً بعنوان mongodb://127.0.0.1:27017/shoplite، أو في Atlas بعنوان يبدأ بـ mongodb+srv، أو في الذاكرة للاختبارات فقط. عنوان الاتصال سر لأنه قد يحتوي كلمة مرور، فنضعه في ملف .env باسم MONGODB_URI. نتصل مرة واحدة عند بدء التشغيل بـ mongoose.connect، فتُفتح مجموعة اتصالات (pool) يشترك فيها التطبيق كله، ونتابع أحداث الاتصال، ونفحص readyState في نقطة الصحة. عند إيقاف الخادم نتوقف عن استقبال الطلبات ثم نغلق الاتصال بقاعدة البيانات. سكربت seed يملأ البيانات الأولية بأمر واحد. الـ driver وحده لا يمنع تخزين بيانات خاطئة، وهذا دور مخططات Mongoose.
:::

```slide
type: code
title: Connect once, shut down cleanly
lang: ts
file: src/db.ts
steps:
  - caption: "**The address** comes from .env: local, Atlas, or in-memory for tests."
    lang: ini
    file: .env
    code: |
      MONGODB_URI=mongodb://127.0.0.1:27017/shoplite
      # Atlas: mongodb+srv://<user>:<password>@<cluster>.mongodb.net/shoplite
  - caption: "**Connect once**: a pool for the whole app; events for the logs."
    code: |
      export async function connect(uri = process.env.MONGODB_URI ?? DEFAULT_URI) {
        mongoose.connection.on("connected", () => console.log("MongoDB connected"));
        mongoose.connection.on("error", (error) => console.error("MongoDB error:", error.message));
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      }
  - caption: "**Start** only when connected; **stop** gracefully on SIGTERM."
    file: src/server.ts
    code: |
      await connect();
      const server = createApp().listen(port);

      process.on("SIGTERM", () => server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
      }));
notes: |
  Use 127.0.0.1, not localhost: Node.js may try IPv6 first and MongoDB only listens on IPv4 by default.
```

```slide
type: code
title: "Without Mongoose: the driver (example 02)"
lang: ts
file: examples/02-driver.ts
steps:
  - caption: "**Collections** take plain objects."
    code: |
      const products = mongoose.connection.db!.collection("driver_demo");
      await products.insertOne({ slug: "lamp", name: "Arc LED desk lamp", price: 650, stock: 8 });
      await products.find({ price: { $lt: 700 } }).toArray();
      await products.updateOne({ slug: "lamp" }, { $inc: { stock: -1 } });
  - caption: "**No schema**: MongoDB accepts anything."
    code: |
      await products.insertOne({ slug: "hub", price: "900" }); // a string price: nothing stops it
      typeof (await products.findOne({ slug: "hub" }))?.price;  // "string"
notes: |
  This is why we use Mongoose: one schema that every write goes through.
```

```slide
type: section
title: Models and Schemas
subtitle: Types, rules, indexes and behaviour, in one place
```

## Creating Models and Schemas with Mongoose

### Schema → model → documents

```ts
// src/models/Product.ts
const productSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^[a-z0-9-]+$/, "Use lowercase letters, digits and dashes"] },
    name: { type: String, required: [true, "Enter a name"], trim: true, minlength: 3, maxlength: 80 },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: [1, "The price must be at least 1 EGP"],
             validate: { validator: Number.isInteger, message: "Prices are whole pounds" } },
    was: { type: Number, default: null, validate: { validator(was) { return was === null || was > this.price; }, message: "The old price must be more than the price" } },
    stock: { type: Number, default: 0, min: [0, "Stock can't be negative"] },
    short: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: "", trim: true },
    specs: { type: Map, of: String, default: {} },
  },
  { timestamps: true },
);

export const Product = mongoose.model("Product", productSchema); // → the "products" collection
```

- A **schema** describes the fields: their **type**, whether they're **required**, **defaults**, **validators** and
  **setters** (`trim`, `lowercase`, `uppercase`).
- A **model** (`Product`) is the class you query with: `Product.find()`, `Product.create()`. Its collection is the
  model name in lower case and plural: `products`.
- A **document** is one instance: `const lamp = await Product.findOne({ slug: "lamp" })`, with `lamp.save()`.

### Types

| Schema type | Stores | Notes |
|---|---|---|
| `String`, `Number`, `Boolean`, `Date` | the obvious | **cast** on the way in: `"10"` → `10`, `"2026-12-24"` → a Date |
| `Schema.Types.ObjectId` + `ref` | an id of another document | relationships (topic 4) |
| `[String]`, `[subSchema]` | arrays | default `[]` |
| `{ city: String, … }` or a sub-schema | a nested object | e.g. an order's address |
| `Map` (`of: String`) | an object with any keys | the product's specs |
| `Schema.Types.Decimal128` | exact decimals | money with piastres; ShopLite uses whole pounds |

### Built-in validators

| Type | Validators |
|---|---|
| All | `required`, `validate: { validator, message }` (your own), `enum` |
| String | `minlength`, `maxlength`, `match` (a regex), `enum` |
| Number, Date | `min`, `max` |

Each takes a custom message: `min: [1, "The price must be at least 1 EGP"]`. Validators run on `save()`,
`create()` and `validate()`; update operations run them only with `runValidators: true` (topic 5).

A custom validator can compare fields: `this` is the document, so `was > this.price`. (In update validators `this`
is the *query*, not the document, so cross-field rules are safest with load-change-save, as ShopLite's PATCH does.)

### `unique` is an index, not a validator

`unique: true` asks MongoDB to build a **unique index**. The check happens in the database, when the insert arrives,
and breaking it is a **duplicate-key error (E11000)**, not a `ValidationError`. It's also the only reliable way to
stop duplicates: checking "does this slug exist?" before inserting can be beaten by two requests at the same moment.

### Indexes

An index is a sorted copy of some fields that lets MongoDB find documents without reading the whole collection:

```ts
category: { type: String, index: true },                  // a single-field index
productSchema.index({ category: 1, price: 1 });           // category lists sorted by price
productSchema.index({ name: "text", short: "text" });     // full-text search
```

Index the fields you filter and sort on most. Each index makes writes a little slower and uses memory, so don't index
everything. In Compass, the "Explain" button shows whether a query used an index (`IXSCAN`) or read everything
(`COLLSCAN`).

### Options, virtuals, methods and statics

```ts
{ timestamps: true }                                       // createdAt and updatedAt, maintained for you

productSchema.virtual("onSale").get(function () {          // computed, not stored
  return this.was !== null;
});

couponSchema.method("discountFor", function (subtotal: number) { … });   // what one document can do
couponSchema.static("findUsable", function (code: string) { … });        // queries on the whole collection
```

### What the API sends: `toJSON`

`res.json(product)` calls the document's `toJSON()`. A **transform** decides what clients see, so the API keeps the
shape the React shop already knows:

```ts
toJSON: {
  virtuals: true,
  transform(_doc, ret) {
    ret.id = ret.slug;     // the public id is the slug: /api/products/lamp
    delete ret._id;        // MongoDB's internals stay inside
    delete ret.__v;        // Mongoose's version key
    delete ret.slug;
    return ret;
  },
}
```

### TypeScript

Mongoose infers a TypeScript type from a schema (`InferSchemaType<typeof productSchema>`). With methods and statics,
the documented pattern is three interfaces (fields, methods, the model with statics) passed to
`new Schema<Fields, Model, Methods>()`, as task 01 does.

::: task Task 01: the Coupon model
In `tasks/01-coupon-model/Coupon.ts`, write ShopLite's Coupon model: a unique, upper-case `code` of 4–12 letters and
digits; a `kind` of percent or amount; a `value` whose limits depend on the kind; `minSubtotal`, `expiresAt` and
`active` with defaults; timestamps; the methods `isUsable()` and `discountFor(subtotal)`, and the static
`findUsable(code)`. `npm run task tasks/01-coupon-model` runs its 6 tests.
:::

::: solution
```ts
const couponSchema = new Schema<CouponFields, CouponModel, CouponMethods>(
  {
    code: { type: String, required: [true, "Enter a code"], unique: true, uppercase: true, trim: true,
            match: [/^[A-Z0-9]{4,12}$/, "Codes are 4–12 letters and digits"] },
    kind: { type: String, required: true, enum: { values: ["percent", "amount"], message: "kind is percent or amount" } },
    value: { type: Number, required: true, validate: { validator(value: number) {
      const kind = (this as { kind?: string }).kind;
      return Number.isInteger(value) && (kind === "percent" ? value >= 1 && value <= 90 : value >= 1);
    }, message: (p) => `${p.value} isn't a valid value: 1–90 for percent, a whole number of pounds for amount` } },
    minSubtotal: { type: Number, default: 0, min: 0 },
    expiresAt: { type: Date, default: null },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

couponSchema.method("isUsable", function (this: CouponDoc, now = new Date()) {
  return this.active && (!this.expiresAt || this.expiresAt > now);
});
couponSchema.method("discountFor", function (this: CouponDoc, subtotal: number, now = new Date()) {
  if (!this.isUsable(now) || subtotal < this.minSubtotal) return 0;
  return this.kind === "percent" ? Math.round((subtotal * this.value) / 100) : Math.min(this.value, subtotal);
});
couponSchema.static("findUsable", function (code: string, now = new Date()) {
  return this.findOne({ code: code.trim().toUpperCase(), active: true, $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }] });
});
```

`uppercase: true` cleans the code before it's validated and saved, so `" welcome10 "` matches the regex and
`findUsable("welcome10")` still finds it. The duplicate test waits for `Coupon.init()`: the unique index must exist
before the second insert, or MongoDB has nothing to enforce.
:::

::: ar
المخطط (schema) يصف الحقول ونوع كل حقل وكونه مطلوباً وقيمه الافتراضية ومدقِّقاته (validators)، والنموذج (model) هو الصنف الذي نستعلم به، والمستند (document) نسخة واحدة منه. يحوّل Mongoose القيم إلى النوع الصحيح (casting) ويوفر مدققات جاهزة مثل required و min و maxlength و match و enum، ومدققات خاصة بنا يمكنها مقارنة الحقول. الخيار unique فهرس في قاعدة البيانات وليس مدققاً، ومخالفته خطأ E11000. الفهارس تسرّع البحث والترتيب وتبطئ الكتابة قليلاً. ونضيف timestamps والحقول المحسوبة (virtuals) والدوال (methods و statics)، ونتحكم في شكل ما ترسله الـ API عبر toJSON فنعرض id ونخفي ‎_id و ‎__v.
:::

```slide
type: code
title: A schema, a model, a document
lang: ts
file: src/models/Product.ts
steps:
  - caption: "**Types**, **required**, **setters** (trim, lowercase) and **messages**."
    code: |
      const productSchema = new Schema({
        slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
        name: { type: String, required: [true, "Enter a name"], trim: true, minlength: 3, maxlength: 80 },
        price: { type: Number, required: true, min: [1, "The price must be at least 1 EGP"] },
        stock: { type: Number, default: 0, min: [0, "Stock can't be negative"] },
        specs: { type: Map, of: String, default: {} },
      }, { timestamps: true });
  - caption: "**A validator** across fields: this is the document."
    code: |
      was: {
        type: Number,
        default: null,
        validate: {
          validator(this: { price: number }, was: number | null) { return was === null || was > this.price; },
          message: "The old price must be more than the price",
        },
      },
  - caption: "**The model**: the class you query with; collection \"products\"."
    code: |
      export const Product = mongoose.model("Product", productSchema);

      const lamp = await Product.findOne({ slug: "lamp" }); // a document
      lamp!.stock -= 1;
      await lamp!.save();                                   // validates, then writes
notes: |
  In Compass after a save: createdAt, updatedAt and __v appear. None of them were in products.json.
```

```slide
type: cards
title: More than fields
cards:
  - title: "unique: an index"
    text: "Checked by MongoDB on insert: E11000, not a ValidationError."
    icon: "!"
  - title: "Indexes"
    text: "{ category: 1, price: 1 } for filtered, sorted lists."
    icon: "⇅"
    color: teal
  - title: "Virtuals, methods, statics"
    text: "onSale; coupon.discountFor(); Coupon.findUsable()."
    icon: "ƒ"
  - title: "toJSON"
    text: "Send id, hide _id and __v: the shape the shop knows."
    icon: "{ }"
    color: teal
notes: |
  Run example 03: casting ("10" → 10), defaults, validate() without saving, a method and a static.
```

```slide
type: lab
label: Task
title: "Task 01: the Coupon model"
goal: Validators (one across fields), defaults, methods and a static.
tasks:
  - "Open `code/tasks/01-coupon-model/Coupon.ts` (the types are given)"
  - "code, kind, value with the rules and messages in the comment"
  - "minSubtotal, expiresAt, active; timestamps"
  - "isUsable, discountFor and findUsable"
  - "npm run task tasks/01-coupon-model"
starter: code/tasks/01-coupon-model/
done:
  - "Type check passes and all 6 tests pass"
notes: |
  The tests use an in-memory MongoDB: the first run downloads it. Solution in solutions/01-coupon-model/.
```

```slide
type: section
title: CRUD Operations
subtitle: Create, read, update, delete, and the queries in between
```

## Performing CRUD Operations (Create, Read, Update, Delete)

### Create

```ts
const lamp = await Product.create({ slug: "lamp-mini", name: "Arc mini lamp", category: "Accessories", price: 450, short: "A small lamp." });
await Product.insertMany(products);          // many at once (seed.ts)

const doc = new Product({ … });              // or: build, change, then save
await doc.save();
```

`create()` and `save()` cast, apply defaults, run validators, then insert. The new document has its `_id` and
timestamps.

### Read

```ts
await Product.find();                                          // every product
await Product.find({ category: "Audio" });                     // equality
await Product.find({ price: { $gte: 500, $lte: 1500 } });      // comparison operators
await Product.find({ category: { $in: ["Audio", "Bags"] } });  // one of several
await Product.find({ stock: { $gt: 0 }, was: { $ne: null } }); // several conditions: AND
await Product.find({ $or: [{ name: /lamp/i }, { short: /lamp/i }] });
await Product.findOne({ slug: "lamp" });                       // the first match, or null
await Product.findById("6b2d5ac97cf4630f1ded51ab");            // by _id
await Product.countDocuments({ stock: { $gt: 0 } });
await Product.exists({ slug: "lamp" });                        // { _id } or null: cheaper than findOne
```

| Operator | Means |
|---|---|
| `$eq`, `$ne` | equal, not equal |
| `$gt`, `$gte`, `$lt`, `$lte` | greater / less than (or equal) |
| `$in`, `$nin` | in / not in a list |
| `$and`, `$or`, `$not` | combine conditions |
| `$exists` | the field is there (or not) |
| `$regex` (or a JS regex) | text pattern; slow without a suitable index |
| `$text` | full-text search (needs a text index) |
| `$elemMatch`, dot paths (`"address.governorate"`) | inside arrays and sub-documents |

Queries are **chainable** and run when you `await` them:

```ts
await Product.find(filter)
  .select("slug name price -_id")   // projection: only these fields
  .sort({ price: -1, name: 1 })     // -1 descending
  .skip((page - 1) * limit)         // pages
  .limit(limit)
  .lean();                          // plain objects: faster, but no methods, virtuals or save()
```

ShopLite's list route builds the filter from the validated query string, and runs the page and the count in parallel:

```ts
// src/routes/products.ts
const filter = toFilter(q); // { category: /^audio$/i, price: { $gte: 500 }, stock: { $gt: 0 } }
const [items, total] = await Promise.all([
  Product.find(filter).sort(SORTS[q.sort]).skip((q.page - 1) * q.limit).limit(q.limit),
  Product.countDocuments(filter),
]);
res.set("X-Total-Count", String(total)).json(items);
```

Text from users that goes into a regular expression must be **escaped** (`q=.*` would otherwise match everything,
and some patterns are very slow). And never pass `req.query` or `req.body` straight into a filter: a client could send
`{ "price": { "$gt": 0 } }` as JSON and change what the query means (**NoSQL injection**). Validating with zod first,
as ShopLite does, means only the expected types reach the database.

### Update

```ts
// On the server, without loading: atomic operators
await Product.updateOne({ slug: "lamp" }, { $inc: { stock: -2 } });
await Product.updateMany({ category: "Bags" }, { $set: { description: "Free delivery" } });
const hub = await Product.findOneAndUpdate({ slug: "hub" }, { $set: { price: 850 } }, { returnDocument: "after", runValidators: true });

// Load, change, save: every validator and hook runs, and "this" is the whole document
const mouse = await Product.findOne({ slug: "mouse" });
mouse!.set({ price: 300 });
await mouse!.save();
```

| Operator | Does |
|---|---|
| `$set`, `$unset` | set or remove fields |
| `$inc` | add to a number (negative to subtract) |
| `$push`, `$pull`, `$addToSet` | add to or remove from an array |
| `$min`, `$max` | keep the smaller / larger value |

Choose **atomic operators** when two requests could change the same document at once (stock!), and **load-change-save**
when the rules need the whole document (ShopLite's PATCH: "the old price must be more than the price").

### Delete

```ts
const { deletedCount } = await Product.deleteOne({ slug: "lamp-mini" });
await Product.deleteMany({ stock: 0, category: "Bags" });
await Product.findOneAndDelete({ slug: "hub" }); // returns what was deleted
```

`deletedCount === 0` means nothing matched: the route answers 404. Shops often prefer a **soft delete** (an
`archived: true` field) for products that appear in old orders.

### Relationships: embed or reference?

| Embed (a sub-document or array) | Reference (store the other document's `_id`) |
|---|---|
| The data belongs to this document and is read with it | The data has a life of its own and is shared |
| An order's lines and address; a product's specs | An order's products; a review's customer |
| One read; atomic updates of the whole document | A second query (`populate`) or a `$lookup` |
| Keep arrays bounded (a document is at most 16 MB) | Unbounded is fine |

An order **references** its products *and* **copies** the name and price at the time of ordering: the order must
not change when the product's price changes next week.

```ts
const orderSchema = new Schema({
  lines: [{ product: { type: Schema.Types.ObjectId, ref: "Product" }, name: String, price: Number, qty: Number }],
  address: { governorate: String, city: String, street: String },
});

await Order.findOne({ number: "SL-1001" }).populate("lines.product", "slug stock"); // ids → documents
```

### Aggregations

An **aggregation pipeline** processes documents in stages, in the database. ShopLite's `/api/categories`:

```ts
await Product.aggregate([
  { $group: { _id: "$category", count: { $sum: 1 } } },
  { $sort: { _id: 1 } },
]); // [{ _id: "Accessories", count: 2 }, …]
```

Common stages: `$match` (filter), `$group`, `$sort`, `$project`, `$unwind` (one document per array item), `$lookup`
(join another collection), `$limit`. Example 05 counts units sold per product from the orders.

::: deprecated Callbacks, `count()`, `remove()` and `findByIdAndRemove()` → promises, `countDocuments()`, `deleteOne()`
#### What it is
Older Mongoose code passes callbacks, `Product.find({}, (err, docs) => { … })`, and uses `Model.count()`,
`doc.remove()`, `Model.remove()` and `findByIdAndRemove()`.

#### Why it's deprecated
Mongoose 7 (2023) removed callback support entirely: every query returns a promise-like `Query` you `await`.
`count()` was ambiguous (it could ignore the filter on sharded collections); the `remove` family mixed "one" and
"many" and was renamed.

#### What replaced it
`await Product.find(filter)`; `countDocuments(filter)` (or `estimatedDocumentCount()` for a quick total);
`deleteOne()`, `deleteMany()`, `findOneAndDelete()`, `findByIdAndDelete()`.

#### When you'll still see it
In tutorials and Stack Overflow answers from before 2023, and projects stuck on Mongoose 5 or 6.
:::

::: ar
عمليات CRUD هي الإنشاء والقراءة والتحديث والحذف. ننشئ بـ create أو insertMany أو save، ونقرأ بـ find و findOne و findById مع مرشحات (filters) تستخدم عوامل مثل ‎$gte و ‎$in و ‎$or، ونحدد الحقول (projection) ونرتب ونقسم إلى صفحات بـ skip و limit، و lean تعيد كائنات بسيطة أسرع. يجب تهريب نص البحث قبل وضعه في تعبير منتظم، وعدم تمرير req.body مباشرة إلى المرشح لتجنب حقن NoSQL. نحدّث بعوامل ذرية مثل ‎$inc و ‎$set عندما قد يغيّر طلبان المستند نفسه، أو بالتحميل ثم التعديل ثم الحفظ عندما تحتاج القواعد المستند كاملاً. نحذف بـ deleteOne. في العلاقات نضمّن (embed) ما ينتمي إلى المستند ونشير (reference) إلى ما له حياة مستقلة، ونستخدم populate وخطوط التجميع (aggregation).
:::

```slide
type: code
title: Create and read
lang: ts
file: examples/04-crud.ts
steps:
  - caption: "**Create**: cast, defaults, validate, insert."
    code: |
      const lamp = await Product.create({ slug: "lamp-mini", name: "Arc mini lamp",
        category: "Accessories", price: 450, short: "A small lamp." });
      await Product.insertMany(products);
  - caption: "**Read**: filters with operators."
    code: |
      await Product.find({ price: { $lte: 900 }, stock: { $gt: 0 } });
      await Product.find({ category: { $in: ["Audio", "Bags"] } });
      await Product.findOne({ slug: "hub" });          // or null
      await Product.countDocuments({ stock: { $gt: 0 } });
  - caption: "**Chain**: projection, sort, pages; lean for plain objects."
    code: |
      await Product.find(filter)
        .select("slug name price -_id")
        .sort({ price: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean();
notes: |
  Run example 04 and compare each line of output with its query.
```

```slide
type: code
title: Update and delete
lang: ts
file: examples/04-crud.ts
steps:
  - caption: "**Atomic operators**: changed on the server, safe when requests race."
    code: |
      await Product.updateOne({ slug: "lamp" }, { $inc: { stock: -2 } });
      const hub = await Product.findOneAndUpdate(
        { slug: "hub" }, { $set: { price: 850 } },
        { returnDocument: "after", runValidators: true });
  - caption: "**Load, change, save**: every validator sees the whole document."
    code: |
      const mouse = await Product.findOne({ slug: "mouse" });
      mouse!.set({ price: 300 });
      await mouse!.save();
  - caption: "**Delete**: deletedCount 0 means a 404."
    code: |
      const { deletedCount } = await Product.deleteOne({ slug: "lamp-mini" });
      if (deletedCount === 0) throw new HttpError(404, "There's no product with that id.");
notes: |
  findOneAndUpdate returns the OLD document unless you ask for returnDocument: "after".
```

```slide
type: compare
title: Embed or reference?
left:
  label: "Embed"
  color: teal
  title: It belongs to this document
  items:
    - "An order's lines and address"
    - "Read together, updated atomically"
    - "Keep arrays bounded (16 MB)"
right:
  label: "Reference"
  color: accent
  title: It has a life of its own
  items:
    - "The products in an order"
    - "populate() or $lookup to read"
    - "Copy what must not change: price"
notes: |
  Example 05: the order keeps the price it was sold at, while populate shows today's stock.
```

```slide
type: code
title: "Searching safely, and aggregations"
lang: ts
file: src/routes/products.ts
steps:
  - caption: "**Never** pass req.query into a filter; **escape** user text in a regex."
    code: |
      // ?price[$gt]=0 or {"price": {"$gt": 0}} would change the query: validate with zod first
      const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [{ name: new RegExp(escapeRegex(q.q), "i") }, { short: new RegExp(escapeRegex(q.q), "i") }];
  - caption: "**Page and count** in parallel."
    code: |
      const [items, total] = await Promise.all([
        Product.find(filter).sort(SORTS[q.sort]).skip((q.page - 1) * q.limit).limit(q.limit),
        Product.countDocuments(filter),
      ]);
  - caption: "**Aggregation**: the database groups and counts."
    code: |
      await Product.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]);
notes: |
  Try /api/products?q=.* : without escaping, it would return everything.
```

```slide
type: section
title: Database Errors and Validation
subtitle: The right HTTP answer for every failure
```

## Handling Database Errors and Validation

### What can go wrong, and what to answer

Example 06 triggers each one:

| Error | Cause | Answer |
|---|---|---|
| `mongoose.Error.ValidationError` | the document breaks the schema's rules | **400**, one message per field |
| `mongoose.Error.CastError` | a value can't become the right type: `findById("not-an-id")`, `price: "cheap"` | **400** |
| `MongoServerError` with `code: 11000` | a unique index says no (a duplicate slug, email, order number) | **409** Conflict |
| `null` from `findOne`/`findById` | nothing matches: not an error to MongoDB | **404**, decided by the route |
| Server selection timeout, network errors | the database is down or unreachable | **503**, log it |
| Anything else | a bug | **500**, log it |

### Two layers of validation

| Layer | Checks | ShopLite |
|---|---|---|
| **zod** at the edge (Session 2) | the request's **shape**: types, required keys, no unknown fields | `productInput`, `productPatch`, the query string |
| **Mongoose schema** | the **data's rules**: limits, formats, rules across fields | `price ≥ 1`, `was > price`, slug format |
| **MongoDB indexes** | what only the database can know | `unique` slug |

Rules live in **one** place each. ShopLite's zod body schema only checks types; the limits (minimum price, the old
price rule) are in the Mongoose schema, which every write goes through, including scripts and future routes.

### Mapping database errors in one place

The error handler from Session 2 gets one more step: turn known database errors into `HttpError`s.

```ts
// src/middleware/errors.ts
export function fromDatabase(error: unknown): HttpError | null {
  if (error instanceof mongoose.Error.ValidationError) {
    const fields = Object.fromEntries(Object.entries(error.errors).map(([path, e]) => [path, e.message]));
    return new HttpError(400, "Please check the highlighted fields.", fields);
  }
  if (error instanceof mongoose.Error.CastError) {
    return new HttpError(400, `"${String(error.value)}" isn't a valid ${error.path}.`, { [error.path]: "Invalid value" });
  }
  if (isDuplicateKey(error)) {                                    // (error as { code?: number }).code === 11000
    const field = Object.keys(error.keyValue ?? {})[0] ?? "value";
    return new HttpError(409, `That ${field === "slug" ? "id" : field} is already used.`, { [field === "slug" ? "id" : field]: "Already used" });
  }
  return null;
}
```

Routes stay simple: they `await` the database and throw `HttpError(404)` when nothing is found. Everything else
reaches the error handler, which already sends `{ message, fields }`:

```http
POST /api/products   { "id": "lamp-mini", "name": "Ab", "price": 0, … }
400 { "message": "Please check the highlighted fields.",
      "fields": { "name": "Path `name` (`Ab`, length 2) is shorter than the minimum allowed length (3).",
                  "price": "The price must be at least 1 EGP" } }
```

Write your own messages for anything customers will read: Mongoose's defaults (like the `name` one above) are written
for developers.

### Updates and validators

`updateOne`, `updateMany` and `findOneAndUpdate` **skip validators** unless you pass `runValidators: true` (example 06
stores a negative stock without it). Even then, update validators only see the fields being changed, and `this` is the
query, not the document, so rules across fields don't work there. That's why ShopLite's PATCH loads the product,
`set()`s the changes and `save()`s it.

### Race conditions and atomic updates

Two customers order the last two lamps at the same moment. "Read the stock, check it, write the new stock" in the API
can sell four: both requests read 2, both see enough, both write 0. The fix is to let MongoDB do the check and the
change in **one** operation:

```ts
const updated = await Product.findOneAndUpdate(
  { slug: "lamp", stock: { $gte: qty } }, // only if there's enough…
  { $inc: { stock: -qty } },              // …take it, in the same operation
);
if (!updated) throw new HttpError(409, "Arc LED desk lamp: only 1 left.");
```

Homework three's test sends five orders at once for 8 lamps (2 each): exactly four succeed. The same applies to
order numbers: "count the orders and add 1" gives two orders the same number, so a counter document is increased
with `$inc` instead.

For changes to *several* documents that must all happen or none (take stock for three products and create the order),
MongoDB has **transactions** (`session.withTransaction()`), on a replica set (Atlas always is one). Without them,
undo what you did when a later step fails, as the homework does.

### Testing against a real MongoDB

ShopLite's tests run against **mongodb-memory-server**: a real `mongod`, started in memory for each test file, so
indexes, operators and errors behave exactly as in production, and the tests never touch your data:

```ts
// test/setup.ts (vitest.config.ts: setupFiles)
beforeAll(async () => {
  server = await MongoMemoryServer.create();
  await mongoose.connect(server.getUri());
});
afterEach(async () => {
  const collections = await mongoose.connection.db!.collections();
  await Promise.all(collections.map((c) => c.deleteMany({}))); // empty, but keep the indexes
});
afterAll(async () => {
  await mongoose.disconnect();
  await server.stop();
});
```

The first run downloads a MongoDB binary (about 100 MB) into the project's cache; after that it starts in about a
second.

::: deprecated `new: true` and `validateSync()` → `returnDocument: "after"` and `await validate()`
#### What it is
`findOneAndUpdate(filter, update, { new: true })` asked Mongoose for the updated document, and
`doc.validateSync()` validated without waiting.

#### Why it's deprecated
Mongoose 9 deprecates `new` in favour of the MongoDB driver's own option name, and deprecates `validateSync()`
because it silently skips asynchronous validators. Both print warnings and will be removed in Mongoose 10.

#### What replaced it
`{ returnDocument: "after" }` (or `"before"`, the default), and `await doc.validate()` in a `try`/`catch`.

#### When you'll still see it
In nearly every Mongoose tutorial and in code written for Mongoose 8 or older.
:::

::: task Task 02: the coupons API
In `tasks/02-coupons-api/coupons.ts`, build CRUD routes for coupons on the model from task 01: a staff-only list,
a public `GET /api/coupons/:code/check?subtotal=`, and staff-only create, update and delete. Throw `HttpError` for 404s
and let the database's errors reach the error handler. `npm run task tasks/02-coupons-api` runs its 5 tests.
:::

::: solution
```ts
router.get("/:code/check", validate({ params: codeParams, query: checkQuery }), async (req, res) => {
  const { code } = req.params as CodeParams;
  const { subtotal } = res.locals.query as { subtotal: number };
  const coupon = await Coupon.findUsable(code);
  if (!coupon) throw new HttpError(404, "This coupon doesn't exist or has expired.");
  res.json({ code: coupon.code, discount: coupon.discountFor(subtotal) });
});

router.post("/", staff, async (req, res) => {
  const coupon = await Coupon.create(req.body); // ValidationError → 400, E11000 → 409: the error handler does it
  res.status(201).location(`/api/coupons/${coupon.code}`).json(coupon);
});

router.patch("/:code", staff, validate({ params: codeParams }), async (req, res) => {
  const coupon = await Coupon.findOne({ code: (req.params as CodeParams).code });
  if (!coupon) throw new HttpError(404, "There's no coupon with that code.");
  coupon.set(req.body);
  await coupon.save(); // value's validator needs kind: load, change, save
  res.json(coupon);
});
```

The `codeParams` schema upper-cases the code, so `/api/coupons/welcome10/check` finds `WELCOME10`. The list sorts with
`.sort({ code: 1 })`; delete checks `deletedCount`.
:::

::: ar
أخطاء قاعدة البيانات أنواع: ValidationError عند مخالفة قواعد المخطط فنجيب 400 مع رسالة لكل حقل، و CastError عندما لا يمكن تحويل القيمة مثل معرّف غير صالح فنجيب 400، وخطأ المفتاح المكرر 11000 من الفهرس الفريد فنجيب 409، و null عند عدم وجود نتيجة فيقرر المسار أنها 404، وانقطاع قاعدة البيانات فنجيب 503. التحقق على طبقتين: zod لشكل الطلب ومخطط Mongoose لقواعد البيانات، والفهارس لما لا تعرفه إلا قاعدة البيانات. نحوّل هذه الأخطاء في مكان واحد في معالج الأخطاء. التحديثات تتخطى المدققات إلا مع runValidators. لتجنب البيع أكثر من المخزون نجمع الفحص والتعديل في عملية ذرية واحدة، ونستخدم المعاملات (transactions) للتغييرات المتعددة. نختبر على MongoDB حقيقية في الذاكرة.
:::

```slide
type: cards
title: Database errors and HTTP answers
cards:
  - title: "ValidationError → 400"
    text: "The schema's rules: one message per field."
    icon: "✎"
  - title: "CastError → 400"
    text: "findById(\"not-an-id\"), price: \"cheap\"."
    icon: "≠"
    color: teal
  - title: "E11000 → 409"
    text: "A unique index: the slug is taken."
    icon: "2×"
  - title: "null → 404 · down → 503"
    text: "Not found is the route's call; outages are logged."
    icon: "∅"
    color: teal
notes: |
  Run example 06: each line shows the error's name and the answer fromDatabase() picks.
```

```slide
type: code
title: Mapping database errors in one place
lang: ts
file: src/middleware/errors.ts
steps:
  - caption: "**ValidationError** and **CastError**: 400."
    code: |
      if (error instanceof mongoose.Error.ValidationError) {
        const fields = Object.fromEntries(Object.entries(error.errors).map(([path, e]) => [path, e.message]));
        return new HttpError(400, "Please check the highlighted fields.", fields);
      }
      if (error instanceof mongoose.Error.CastError)
        return new HttpError(400, `"${String(error.value)}" isn't a valid ${error.path}.`);
  - caption: "**Duplicate key** (11000): 409, naming the field."
    code: |
      if (isDuplicateKey(error)) {
        const field = Object.keys(error.keyValue ?? {})[0] ?? "value";
        return new HttpError(409, `That ${field} is already used.`, { [field]: "Already used" });
      }
  - caption: "**Routes stay simple**: await, throw 404, let the rest through."
    file: src/routes/products.ts
    code: |
      router.post("/", admin, validate({ body: productInput }), async (req, res) => {
        const { id, ...fields } = req.body;
        const product = await Product.create({ slug: id, ...fields }); // may throw 400 or 409
        res.status(201).location(`/api/products/${product.slug}`).json(product);
      });
notes: |
  The answer is the same { message, fields } the React checkout already shows. No route catches anything itself.
```

```slide
type: code
title: Never sell the last lamp twice
lang: ts
file: solutions/homework-three/orders.ts
steps:
  - caption: "**The race**: read, check, write. Two requests both see 2 left."
    code: |
      const lamp = await Product.findOne({ slug: "lamp" });
      if (lamp!.stock < qty) throw new HttpError(409, "Not enough");
      lamp!.stock -= qty;           // another request did the same meanwhile
      await lamp!.save();           // both succeed: 4 lamps sold, 2 in stock
  - caption: "**Atomic**: the check and the change are one operation."
    code: |
      const updated = await Product.findOneAndUpdate(
        { slug: "lamp", stock: { $gte: qty } },
        { $inc: { stock: -qty } },
      );
      if (!updated) throw new HttpError(409, "Arc LED desk lamp: only 1 left.");
  - caption: "**Numbers too**: a counter with $inc, not countDocuments() + 1."
    file: solutions/homework-three/Order.ts
    code: |
      const counter = await Counter.findOneAndUpdate(
        { _id: "order" }, { $inc: { seq: 1 } }, { upsert: true, returnDocument: "after" });
      return `SL-${1000 + counter.seq}`;
notes: |
  The homework's test sends 5 orders at once for 8 lamps. The counting version fails it; the atomic one passes.
```

```slide
type: code
title: Testing with an in-memory MongoDB
lang: ts
file: test/setup.ts
steps:
  - caption: "**A real mongod**, in memory, per test file."
    code: |
      beforeAll(async () => {
        server = await MongoMemoryServer.create();
        await mongoose.connect(server.getUri());
      });
  - caption: "**Empty collections** before every test; indexes stay."
    code: |
      afterEach(async () => {
        const collections = await mongoose.connection.db!.collections();
        await Promise.all(collections.map((c) => c.deleteMany({})));
      });
  - caption: "**Seed**, then test through HTTP."
    file: src/app.test.ts
    code: |
      beforeEach(() => seedProducts());

      it("turns a duplicate id (E11000) into 409", async () => {
        const res = await request(app).post("/api/products").set(KEY).send({ ...lampMini, id: "lamp" });
        expect(res.status).toBe(409);
      });
notes: |
  Real indexes, real operators, real errors, and your own data is never touched.
```

```slide
type: lab
label: Task
title: "Task 02: the coupons API"
goal: CRUD on MongoDB, with database errors mapped to 400, 404 and 409.
tasks:
  - "Open `code/tasks/02-coupons-api/coupons.ts`"
  - "GET / (staff), sorted by code"
  - "GET /:code/check?subtotal= for anyone"
  - "POST, PATCH (load, set, save), DELETE: staff only"
  - "npm run task tasks/02-coupons-api"
starter: code/tasks/02-coupons-api/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  No try/catch needed: the error handler maps ValidationError and E11000. Solution in solutions/02-coupons-api/.
```

```slide
type: lab
label: Homework
title: "Homework three: orders"
goal: An Order model, prices from the database, stock taken atomically.
tasks:
  - "Open `code/assignments/homework-three/` (Order.ts, orders.ts)"
  - "The Order model: lines with references and copies"
  - "POST /api/orders: validate, load, take stock atomically, undo on failure"
  - "GET /api/orders/:id: 400 malformed, 404 unknown"
  - "npm run task assignments/homework-three"
starter: code/assignments/homework-three/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  One test fires five orders at the same moment. Solution in solutions/homework-three/.
```

## Homework Three

In `code/assignments/homework-three/`, store ShopLite's **orders** in MongoDB:

1. **`Order.ts`**: an Order model with a unique `number` (`SL-1001`…, from the given `nextOrderNumber()`), `lines`
   (at least one; each with a `product` reference, the `productId` slug, and *copies* of `name` and `price`, `qty`
   1–5, no `_id` of its own), `customer` (`fullName`, `mobile`), `governorate`, `subtotal`, `delivery`, `total`, a
   `status` (default `pending`), timestamps, and a `toJSON` that sends `id` instead of `_id`.
2. **`POST /api/orders`**: validate the body with zod; load the products by slug (an unknown one is a **400**); take the
   stock **atomically**, line by line, putting back what was taken if a later line fails (**409**
   `"<name>: only <n> left."`); work out the subtotal from the **database's** prices and the delivery with the shop's
   rules; **201** with a `Location` header.
3. **`GET /api/orders/:id`**: the order; a malformed id is a **400** (a `CastError`, already handled), an unknown one
   a **404**.

`npm run task assignments/homework-three` runs its 5 tests, including five orders placed at the same moment. Bonus:
do steps 2's stock changes and the insert in a **transaction** (`mongoose.startSession()` and
`session.withTransaction()`), using `MongoMemoryReplSet` in a test of your own.

::: mistakes
- Connecting to the database inside a route, or on every request, instead of once at start-up.
- Committing a connection string with a password; or `localhost` that resolves to IPv6 while MongoDB listens on IPv4.
- Starting the server before the database connection is ready, so the first requests fail or hang.
- Treating `unique: true` as validation: it's an index, and it only works once the index has been built.
- Checking "does it exist?" before inserting, instead of relying on the unique index (two requests can both pass).
- Updating with `updateOne`/`findOneAndUpdate` and expecting validators to run (they need `runValidators: true`, and
  rules across fields need load-change-save).
- Read-check-write for stock or counters instead of an atomic `$inc` with a condition in the filter.
- Passing `req.body` or `req.query` straight into a filter (NoSQL injection), or user text into a regex unescaped.
- Sending `_id`, `__v` or internal fields because there's no `toJSON` transform.
- `findById` with a malformed id answered as a 500 instead of a 400; a `null` result sent as `200 null`.
- Referencing a product from an order without copying its price, so old orders change when prices do.
- Unbounded embedded arrays (every review inside the product document) that grow towards the 16 MB limit.
- Tests that run against the development database, or that depend on each other's data.
:::

::: discussion
1. Would you store ShopLite's customers' addresses inside the customer document, inside each order, or both? Why?
2. A product is deleted while old orders reference it. What should happen? What does a "soft delete" change?
3. Where should "the old price must be more than the price" live: the React form, the zod schema, the Mongoose schema,
   or all three?
4. Why is `slug` the public id instead of MongoDB's `_id`? What are the downsides?
5. ShopLite now has 6 products. What would you change in the list route when it has 60,000?
6. When would you choose PostgreSQL over MongoDB for a shop like ShopLite?
:::

::: quiz
1. Name three things a database gives an API that an in-memory array doesn't.
2. What's the difference between a collection and a table, and between a document and a row?
3. What is an ObjectId, and what does it contain?
4. Why use `127.0.0.1` rather than `localhost` in a local connection string?
5. Why connect once at start-up, and what does Mongoose do with queries sent before the connection is ready?
6. What should the API do when it receives `SIGTERM`?
7. What's the difference between a schema, a model and a document?
8. What does Mongoose "casting" do? Give an example.
9. Is `unique: true` a validator? What error does a duplicate cause?
10. What does an index cost, and how can you tell whether a query used one?
11. What does a `toJSON` transform do in ShopLite's Product model?
12. Write a filter for products in stock that cost between 500 and 1,500 EGP.
13. What does `.lean()` do, and what do you lose?
14. Why must user text be escaped before it's used in a regular expression, and why shouldn't `req.body` go straight
    into a filter?
15. When do you use an atomic operator like `$inc`, and when load-change-save?
16. When should you embed related data, and when reference it?
17. Which HTTP status fits a `ValidationError`, a `CastError`, an E11000 error, and a `null` from `findOne`?
18. Why do `updateOne` and `findOneAndUpdate` sometimes store invalid data?
19. How does ShopLite's homework stop two orders from buying the same last lamp?
20. Why do the tests use mongodb-memory-server instead of the developer's MongoDB?
:::

::: answers
1. Any three of: data survives restarts; several processes share one source of truth; indexes for fast search and counting; rules in one place; atomic changes; backups.
2. A collection holds documents of possibly different shapes, a table has fixed columns; a document is a JSON-like object that can nest arrays and objects, a row is one flat set of column values.
3. MongoDB's default `_id`: 12 bytes (24 hex characters) that include the creation time, so ids are unique and sort by creation.
4. `localhost` may resolve to the IPv6 address `::1` first, while MongoDB listens on IPv4 `127.0.0.1` by default.
5. One connection pool serves the whole app; Mongoose buffers the queries until the connection is ready (or times out).
6. Stop accepting new requests, let current ones finish, close the database connection, then exit.
7. A schema describes the fields and rules; a model is the class built from it that queries a collection; a document is one instance.
8. It converts values to the schema's type: `"10"` becomes `10`, `"2026-12-24"` becomes a `Date`; values that can't convert cause a CastError.
9. No, it creates a unique index; a duplicate causes a MongoServerError with code 11000 (E11000).
10. Writes get slower and it uses memory and disk; the query's explain plan (Compass's Explain) shows `IXSCAN` (index) or `COLLSCAN` (full scan).
11. It shapes the JSON the API sends: `id` from the slug, without `_id`, `__v` and `slug`, plus virtuals like `onSale`.
12. `{ stock: { $gt: 0 }, price: { $gte: 500, $lte: 1500 } }`.
13. Returns plain JavaScript objects instead of Mongoose documents: faster and lighter, but no methods, virtuals, setters or `save()`.
14. Special characters change the pattern (`.*` matches everything, some patterns are very slow); a body like `{ "price": { "$gt": 0 } }` would add operators to the query (NoSQL injection).
15. `$inc` (atomic) when concurrent requests may change the same document, like stock; load-change-save when rules need the whole document.
16. Embed what belongs to the document and is read with it (order lines, address); reference what lives on its own and is shared (products, customers).
17. 400; 400; 409; 404.
18. Update operations skip validators unless `runValidators: true`, and even then cross-field validators don't see the whole document.
19. `findOneAndUpdate({ slug, stock: { $gte: qty } }, { $inc: { stock: -qty } })`: the check and the change happen in one operation in the database.
20. Each test file gets a fresh, real MongoDB in memory: same behaviour as production, no risk to real data, and tests don't affect each other.
:::

```slide
type: quiz
question: "Two products with the same slug are inserted. What error do you get?"
options:
  - "A ValidationError"
  - "A duplicate-key error, code 11000"
  - "A CastError"
  - "None: MongoDB keeps both"
answer: 1
explain: "unique: true is an index. The database refuses the insert with E11000: answer 409."
```

```slide
type: quiz
question: "Product.updateOne({ slug: \"hub\" }, { stock: -3 }) with min: 0 in the schema. What happens?"
options:
  - "A ValidationError"
  - "It stores -3"
  - "It throws a CastError"
  - "Mongoose rounds it to 0"
answer: 1
explain: "Update operations skip validators unless runValidators: true."
```

```slide
type: quiz
question: "GET /api/orders/not-an-id calls Order.findById. The right answer?"
options:
  - "500"
  - "404"
  - "400: a CastError, the id is malformed"
  - "200 null"
answer: 2
explain: "A malformed ObjectId can't be cast. A well-formed id that doesn't exist is the 404."
```

```slide
type: quiz
question: "How do you stop two orders buying the last lamp at the same moment?"
options:
  - "Read the stock first, then save the new value"
  - "findOneAndUpdate with { stock: { $gte: qty } } and $inc"
  - "A setTimeout between orders"
  - "Check the stock in the React app"
answer: 1
explain: "The condition and the change happen in one database operation, so only one order can take it."
```

```slide
type: recap
items:
  - "A database: data that survives, is shared, indexed and checked"
  - "Connect once (MONGODB_URI in .env); health check; graceful shutdown"
  - "Schemas: types, validators, defaults, indexes, virtuals, methods, toJSON"
  - "CRUD with operators, projection, sort, pages; embed or reference; aggregate"
  - "ValidationError/CastError 400, E11000 409, null 404, down 503: mapped in one place"
  - "Atomic updates for stock and counters; tests on an in-memory MongoDB"
notes: |
  Next session: the complete REST API: structure, accounts and JWT, testing in Jest and Vitest, documentation, deployment.
```
