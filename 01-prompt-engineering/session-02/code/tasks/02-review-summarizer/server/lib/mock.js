// Mock model: realistic fake answers so the apps work in class without an API key.
// Set MOCK_BAD_JSON=1 in .env to make the first answer invalid and watch the retry logic work.

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const title = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export async function mockReply({ system = "", user }) {
  await wait(500 + Math.random() * 500); // feel like a real API call
  const all = `${system}\n${user}`;
  const wantsJson = /json/i.test(all);
  const isRetry = /previous answer was not valid/i.test(user);

  if (wantsJson && process.env.MOCK_BAD_JSON === "1" && !isRetry) {
    return "Sure! Here is the JSON you asked for:\n{ description: 'missing quotes', }"; // invalid on purpose
  }
  if (wantsJson && all.includes('"tagline"')) return JSON.stringify(productDescription(user), null, 2);
  if (wantsJson && all.includes('"pros"')) return "```json\n" + JSON.stringify(reviewSummary(user), null, 2) + "\n```";
  if (wantsJson) return JSON.stringify(genericJson(all), null, 2);
  return textAnswer(user);
}

function section(text, label) {
  const m = text.match(new RegExp(`<${label}>([\\s\\S]*?)</${label}>`, "i"));
  return m ? m[1].trim() : "";
}

function productDescription(user) {
  const name = section(user, "product") || "this product";
  const facts = section(user, "facts").split("\n").map((l) => l.replace(/^[-*]\s*/, "").trim()).filter(Boolean);
  const top = facts.slice(0, 2).join(" and ").toLowerCase() || "great quality";
  return {
    tagline: `${title(name)}: made for everyday use`,
    description: `Meet the ${name}. With ${top}, it fits right into your day. ${facts[2] ? title(facts[2]) + "." : "Simple to use and built to last."}`,
    keywords: [name.toLowerCase(), ...facts.slice(0, 3).map((f) => f.toLowerCase().split(" ").slice(-1)[0])].slice(0, 4),
  };
}

const GOOD = /\b(great|love|excellent|fast|comfortable|perfect|good|amazing|easy|quiet)\b/i;
const BAD = /\b(bad|slow|broke|broken|poor|loud|expensive|hard|disappoint|cheap|stopped)\b/i;
function reviewSummary(user) {
  const reviews = section(user, "reviews").split("\n").map((l) => l.replace(/^[-*\d.]+\s*/, "").trim()).filter(Boolean);
  const pros = reviews.filter((r) => GOOD.test(r)).slice(0, 3).map(shorten);
  const cons = reviews.filter((r) => BAD.test(r)).slice(0, 3).map(shorten);
  const sentiment = pros.length && cons.length ? "mixed" : cons.length ? "negative" : "positive";
  return {
    summary: `Based on ${reviews.length} reviews, customers are ${sentiment === "mixed" ? "mostly happy, with a few complaints" : sentiment === "positive" ? "very happy" : "not happy"}.`,
    pros: pros.length ? pros : ["No clear positives mentioned"],
    cons,
    sentiment,
  };
}
const shorten = (s) => (s.length > 70 ? s.slice(0, 67).trimEnd() + "..." : s);

// Generic: copy the shape of the first JSON example in the prompt and fill it with mock values.
function genericJson(text) {
  const m = text.match(/```json\s*([\s\S]*?)```/i) || text.match(/(\{[\s\S]*\})/);
  let shape = {};
  try { shape = JSON.parse(m ? m[1] : "{}"); } catch { shape = { answer: "string" }; }
  const fill = (v, k) => Array.isArray(v) ? [fill(v[0], k), fill(v[0], k)]
    : typeof v === "number" ? 3
    : typeof v === "boolean" ? true
    : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([kk, vv]) => [kk, fill(vv, kk)]))
    : typeof v === "string" && v.includes("|") ? v.split("|")[0].trim()
    : `mock ${k}`;
  return fill(shape, "value");
}

function textAnswer(user) {
  const firstLine = user.split("\n").find((l) => l.trim()) || "your request";
  return [
    `(Mock answer) You asked: "${shorten(firstLine.trim())}"`,
    "",
    "This is a placeholder reply from the mock model, so the app works without an API key.",
    "To get real answers, set LLM_PROVIDER in the .env file (see README).",
  ].join("\n");
}
