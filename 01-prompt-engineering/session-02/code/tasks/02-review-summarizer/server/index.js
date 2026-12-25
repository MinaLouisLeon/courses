import "./env.js";
import express from "express";
import { providerInfo } from "./lib/llm.js";
import { z } from "zod";
import { completeJson } from "./lib/json.js";
import { SYSTEM, summarizePrompt, SummarySchema } from "./prompts.js";

const app = express();
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => res.json({ ok: true, ...providerInfo() }));

const SummarizeInput = z.object({
  product: z.string().trim().min(1, "Product name is required").max(80),
  reviews: z.string().trim().min(1, "Paste at least one review").max(8000),
});

app.post("/api/summarize", async (req, res, next) => {
  try {
    const parsed = SummarizeInput.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });

    const { data, attempts } = await completeJson({
      system: SYSTEM,
      user: summarizePrompt(parsed.data),
      schema: SummarySchema,
    });
    res.json({ ...data, meta: { attempts, ...providerInfo() } });
  } catch (err) {
    next(err);
  }
});

// Errors: send a clear message to the client, log the details on the server.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Something went wrong" });
});

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => {
  const { provider, model } = providerInfo();
  console.log(`API running on http://localhost:${port}  (provider: ${provider}, model: ${model})`);
});
