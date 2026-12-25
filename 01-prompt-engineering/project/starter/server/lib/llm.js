// LLM client used by the server. Choose a provider in .env:
//   LLM_PROVIDER=mock        no API key needed: returns fake but realistic answers (default)
//   LLM_PROVIDER=anthropic   Claude models     (needs ANTHROPIC_API_KEY)
//   LLM_PROVIDER=openai      any OpenAI-compatible API: OpenAI, Ollama, LM Studio, OpenRouter...
//                            (needs LLM_MODEL; OPENAI_API_KEY; LLM_BASE_URL for non-OpenAI servers)
// Plain fetch, no SDK, so you can see exactly what is sent.
import { mockReply } from "./mock.js";

const getProvider = () => (process.env.LLM_PROVIDER || "mock").toLowerCase();

export function providerInfo() {
  const provider = getProvider();
  return { provider, model: provider === "mock" ? "mock" : process.env.LLM_MODEL || defaultModel() };
}

function defaultModel() {
  if (getProvider() === "anthropic") return "claude-haiku-5-5";
  return undefined; // OpenAI-compatible servers: set LLM_MODEL yourself
}

/**
 * Send one prompt and return the model's text.
 * @param {{ system?: string, user: string, temperature?: number, maxTokens?: number }} req
 */
export async function complete({ system = "", user, temperature = 0.2, maxTokens = 1024 }) {
  const provider = getProvider();
  if (provider === "mock") return mockReply({ system, user });
  if (provider === "anthropic") return anthropic({ system, user, temperature, maxTokens });
  if (provider === "openai") return openaiCompatible({ system, user, temperature, maxTokens });
  throw new Error(`Unknown LLM_PROVIDER "${provider}". Use mock, anthropic or openai.`);
}

async function anthropic({ system, user, temperature, maxTokens }) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("ANTHROPIC_API_KEY is not set in .env");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: process.env.LLM_MODEL || defaultModel(),
      max_tokens: maxTokens,
      temperature,
      system,
      messages: [{ role: "user", content: user }],
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Anthropic API error ${res.status}: ${data?.error?.message || JSON.stringify(data)}`);
  return data.content.filter((b) => b.type === "text").map((b) => b.text).join("");
}

async function openaiCompatible({ system, user, temperature, maxTokens }) {
  const base = (process.env.LLM_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.LLM_MODEL;
  if (!model) throw new Error("LLM_MODEL is not set in .env (a model name from your provider, or e.g. llama3.2 for Ollama)");
  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.OPENAI_API_KEY || "not-needed"}` },
    body: JSON.stringify({
      model,
      temperature,
      max_tokens: maxTokens,
      messages: [...(system ? [{ role: "system", content: system }] : []), { role: "user", content: user }],
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`API error ${res.status}: ${data?.error?.message || JSON.stringify(data)}`);
  return data.choices[0].message.content;
}
