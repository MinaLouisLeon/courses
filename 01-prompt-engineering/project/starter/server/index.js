import "./env.js";
import express from "express";
import { providerInfo } from "./lib/llm.js";
import { z } from "zod";
import { complete } from "./lib/llm.js";
import { completeJson } from "./lib/json.js";
import { fillTemplate } from "./lib/template.js";
import { builtInTemplates } from "./templates.js";
import { parseFields, buildSchema, formatInstructions } from "./schema.js";

const app = express();
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => res.json({ ok: true, ...providerInfo() }));

app.get("/api/templates", (req, res) => res.json(builtInTemplates));

const RunInput = z.object({
  template: z.string().trim().min(1, "The template is empty").max(10000),
  values: z.record(z.string(), z.string()).default({}),
  output: z.enum(["text", "json"]).default("text"),
  fields: z.string().max(2000).default(""),
});

app.post("/api/run", async (req, res, next) => {
  try {
    const parsed = RunInput.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });
    const { template, values, output, fields } = parsed.data;

    let prompt = fillTemplate(template, values);
    const started = Date.now();
    if (output === "json") {
      const list = parseFields(fields);
      prompt += "\n\n" + formatInstructions(list);
      const { data, attempts } = await completeJson({ user: prompt, schema: buildSchema(list) });
      return res.json({ prompt, output: data, valid: true, attempts, ms: Date.now() - started, ...providerInfo() });
    }
    const text = await complete({ user: prompt, temperature: 0.4 });
    res.json({ prompt, output: text, attempts: 1, ms: Date.now() - started, ...providerInfo() });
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
