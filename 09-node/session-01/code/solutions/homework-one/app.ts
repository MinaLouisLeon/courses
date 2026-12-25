// Homework one, solution
import express from "express";
import { deliveryDays, deliveryFee, GOVERNORATES, isGovernorate } from "../../src/lib/delivery.ts";

export const app = express();

app.get("/api/governorates", (_req, res) => {
  res.json(GOVERNORATES.map((name) => ({ name, days: deliveryDays(name), fee: deliveryFee(name, 0) })));
});

app.get("/api/delivery", (req, res) => {
  const governorate = String(req.query.governorate ?? "");
  if (!isGovernorate(governorate)) {
    res.status(400).json({ message: `Unknown governorate: ${governorate}` });
    return;
  }
  const subtotal = req.query.subtotal === undefined ? 0 : Number(req.query.subtotal);
  if (!Number.isInteger(subtotal) || subtotal < 0) {
    res.status(400).json({ message: "subtotal must be a whole number of pounds, 0 or more" });
    return;
  }
  const fee = deliveryFee(governorate, subtotal);
  res.json({ governorate, subtotal, fee, days: deliveryDays(governorate), free: fee === 0 });
});

app.use((req, res) => {
  res.status(404).json({ message: `Cannot ${req.method} ${req.path}` });
});
