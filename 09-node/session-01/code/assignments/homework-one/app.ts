// Homework one: ShopLite's delivery API, built on the same rules as the shop (src/lib/delivery.ts).
// Make the tests pass:  npm run task assignments/homework-one
import express from "express";
import { deliveryDays, deliveryFee, GOVERNORATES, isGovernorate } from "../../src/lib/delivery.ts";

export const app = express();

// TODO 1: GET /api/governorates → [{ name, days, fee }] for all 27, in the order of GOVERNORATES
//         (fee: the fee for an order below the free-delivery threshold, so deliveryFee(name, 0))

// TODO 2: GET /api/delivery?governorate=Cairo&subtotal=900 → { governorate, subtotal, fee, days, free }
//         - an unknown governorate → 400 { message: "Unknown governorate: <name>" }
//         - subtotal is optional (0); otherwise a whole number, 0 or more, or
//           400 { message: "subtotal must be a whole number of pounds, 0 or more" }

// TODO 3: a JSON 404 for everything else

export { deliveryDays, deliveryFee, GOVERNORATES, isGovernorate }; // (remove once you use them)
