import "./env.js";
import express from "express";
import { providerInfo } from "./lib/llm.js";
import { z } from "zod";
import { completeJson } from "./lib/json.js";
import { SYSTEM, describePrompt, DescriptionSchema } from "./prompts.js";

const app = express();
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => res.json({ ok: true, ...providerInfo() }));

// Validate what the browser sends before it goes anywhere near the model.
const DescribeInput = z.object({
  name: z.string().trim().min(1, "Product name is required").max(80),
  facts: z.string().trim().min(1, "Add at least one fact").max(1500),
});

app.post("/api/describe", async (req, res, next) => {
  try {
    const parsed = DescribeInput.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });

    const { data, attempts } = await completeJson({
      system: SYSTEM,
      user: describePrompt(parsed.data),
      schema: DescriptionSchema,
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
