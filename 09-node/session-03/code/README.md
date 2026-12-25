# Session 3 code: MongoDB and Mongoose

Node.js 22.18 or newer, and MongoDB 9.0 (or 8.x) running locally, or a free MongoDB Atlas cluster.

## 1. Get a MongoDB

**Local install (recommended).** Install *MongoDB Community Server* and *MongoDB Compass* (the GUI):

| System | Install | Start |
|---|---|---|
| Windows | The MSI from mongodb.com/try/download/community, with "Install MongoDB as a Service" ticked (Compass is offered at the end) | Starts by itself (Services → MongoDB) |
| macOS | `brew tap mongodb/brew` then `brew install mongodb-community` | `brew services start mongodb-community` |
| Ubuntu | MongoDB's apt repository (docs: "Install MongoDB Community Edition on Ubuntu") | `sudo systemctl start mongod` |

Check it: open Compass and connect to `mongodb://127.0.0.1:27017`, or run `mongosh` (the MongoDB shell).

**Atlas (if installing fails).** Create a free cluster at mongodb.com/atlas, add a database user, allow your IP address
(Network Access), and copy the connection string into `.env`:
`MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/shoplite`.

## 2. Run it

```bash
npm install
cp .env.example .env         # edit MONGODB_URI if you use Atlas
npm run seed                 # the 6 ShopLite products into the shoplite database
npm run dev                  # the API on http://localhost:4000/api/products
npm test                     # tests use their own in-memory MongoDB (the first run downloads it, about 100 MB)
npm run example 04           # run an example: 01 to 06
npm run task tasks/01-coupon-model
```

The examples use `MONGODB_URI` (or `mongodb://127.0.0.1:27017`); if no MongoDB answers, they start a throwaway
in-memory one, so they still run.

| Folder | Contents |
|---|---|
| `examples/` | 01 connecting · 02 the MongoDB driver without Mongoose · 03 schemas, models, methods and statics · 04 CRUD · 05 embedding, references and `populate` · 06 database errors and what the API answers |
| `src/` | ShopLite's API on MongoDB: `db.ts` (connection), `models/Product.ts`, `seed.ts`, the products router with filters, sorting and pages in the database, an aggregation for categories, database errors in `middleware/errors.ts`, graceful shutdown; tests in `app.test.ts` |
| `test/setup.ts` | An in-memory MongoDB for each test file; empty collections before every test |
| `tasks/01-coupon-model/` | A Coupon model: validators (including one across fields), methods and a static |
| `tasks/02-coupons-api/` | CRUD routes for coupons, with the database's errors mapped to 400, 404 and 409 |
| `assignments/homework-three/` | Orders: an Order model, stock taken atomically, order numbers from a counter |
| `solutions/` | Solutions to the tasks and the homework |
