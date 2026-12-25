// Task 02: the catalogue API. Make the tests pass:  npm run task tasks/02-catalogue
import express from "express";
import products from "../../data/products.json" with { type: "json" };

export const app = express();

// TODO 1: GET /api/products → every product

// TODO 2: ?category=accessories (any case) and ?maxPrice=900 (900 or less); both can be used together.
//         maxPrice that isn't a number → 400 { message: "maxPrice must be a number" }

// TODO 3: GET /api/products/:id → the product, or 404 { message: 'There\'s no product with the id "<id>".' }

// TODO 4: GET /api/categories → [{ name, count }], sorted by name

export { products }; // (only so the import isn't unused before you start)
