---
track: React Track
course: Prompt Engineering
courseShort: Prompt Engineering
courseNo: "01"
session: 2
title: Advanced Prompt Engineering Techniques
subtitle: Reasoning, templates, JSON output, coding agents, safe review, and AI features in React apps
glyph: "{ }"
version: "1.0"
objectives:
  - Use chain-of-thought, planning and self-check prompts for multi-step problems
  - Turn prompts into reusable templates with placeholders, kept in code and tested
  - Get structured JSON from a model and validate it with a schema before using it
  - Work effectively with AI in the editor and with coding agents, including project context files
  - Review AI-written code for correctness, security and accessibility
  - Explain how a React app calls an LLM safely through its own server, and handle loading and errors
prerequisites:
  - "Session 1: prompt parts, RCTF, zero-shot and few-shot, iteration"
  - "Basic JavaScript: functions, objects, `fetch`, `async`/`await`"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: templates, structured output, agent context file, code review, React + LLM app"
  - "`code/tasks/` and `code/solutions/`: Lab 1 (review AI code) and Lab 2 (review summariser)"
  - "`code/assignments/prompt-templates/`: turn the prompt library into tested templates"
  - "`../project/`: course project, Prompt Lab (starter and reference)"
outline:
  - Chain-of-thought prompting
  - Prompt templates
  - Structured output (JSON)
  - Coding agents and AI in the editor
  - Reviewing AI-written code safely
  - Calling an LLM API from a React app
flow:
  - "Review: Session 1 assignment"
  - Chain-of-thought
  - Templates and JSON output
  - Coding agents
  - "Lab 1: review AI code"
  - LLM API from React
  - "Lab 2: review summariser"
  - Project brief and recap
titleNotes: |
  Start by asking two or three students to show one prompt from their prompt library assignment.
  Today we turn those prompts into code, and we put AI inside a React app.
agendaNotes: |
  The first three parts are about getting better and more reliable answers. The last three are about working with
  AI as a developer: agents, reviewing their code, and building AI features safely.
---

# Advanced Prompt Engineering Techniques

Session 1 was about writing one good prompt. This session is about making AI **reliable** and **safe** in real
development work:

- getting better answers on hard problems (chain-of-thought),
- reusing prompts in code (templates),
- getting answers your code can use (structured JSON output),
- working with AI tools that edit your code (coding agents),
- checking what they produce (code review),
- and adding AI features to a React app without leaking secrets.

::: tip
Begin with the Session 1 assignment. Ask two or three students to share one prompt and its test log.
Point out good use of context, placeholders and few-shot examples. These prompts become templates later in this session.
:::

::: ar
ابدأ بمراجعة الواجب: اطلب من طالبين أو ثلاثة عرض prompt من مكتبتهم الشخصية مع سجل التجارب.
اربط ذلك بموضوع اليوم: سنحوّل هذه الـ prompts إلى templates داخل الكود، ثم نستخدم الـ AI داخل تطبيق React بطريقة آمنة.
:::

```slide
type: section
title: Chain-of-thought prompting
subtitle: Ask the model to reason before it answers
notes: |
  First technique: getting better answers on problems with several steps.
```

## Chain-of-thought prompting

**Chain-of-thought (CoT)** prompting means asking the model to work through a problem **step by step before giving
its final answer**. Because the model writes one token at a time, writing out the steps first gives it more
"room" to get each step right, instead of jumping straight to a conclusion.

It helps most with problems that have several steps: debugging, planning a feature, checking logic, or comparing
options. It doesn't help much with simple tasks such as "rename this variable".

### Three useful patterns

**1. Reason before fixing (debugging).**

```markdown title=debug-step-by-step.md
This component should show the cart total, but it shows "0" after adding items.

<code>
function CartTotal({ items }) {
  const [total, setTotal] = useState(0);
  useEffect(() => {
    let sum = 0;
    items.forEach((i) => { sum += i.price * i.qty; });
    setTotal(sum);
  }, []);
  return <p>Total: {total} EGP</p>;
}
</code>

Before you suggest a fix:
1. Describe step by step what happens on the first render and when items change.
2. Find the exact line that causes the bug.
3. Then show the fixed code.
```

The model should find that the effect has an empty dependency array, so it runs only once. A good answer goes
further: the state and effect are not needed at all, and the total can be calculated during render.

**2. Plan first, code later.** For a bigger feature, ask for a plan and approve it before any code is written.
It is much cheaper to fix a wrong plan than wrong code.

```markdown title=plan-first.md
I want to add a "wishlist" feature to a React shop (React 19, React Router, Redux Toolkit).

Don't write code yet. First give me a plan:
1. Which components and files need to change or be created
2. What the Redux state shape should look like
3. Edge cases to handle
4. The order to build it in

Wait for my approval before writing any code.
```

**3. Self-check.** After the model answers, ask it to check its own work against your requirements:

```text
Review the code you just wrote against my requirements, one by one.
For each requirement say "met" or "not met" and why, then fix anything that is not met.
```

### A note on reasoning models

Some newer models are "reasoning" or "thinking" models: they reason internally before they answer, so adding
"think step by step" makes little difference. Asking for a **plan** or a **self-check** is still useful with them,
because it gives *you* something to read and correct before code is written.

```slide
type: bullets
title: What is chain-of-thought?
lead: Ask the model to work through the steps before the final answer.
items:
  - "**Why it works**: the model writes one token at a time; writing the steps first gives it room to get each one right"
  - "**Use it for**: debugging, planning features, checking logic, comparing options"
  - "**Skip it for**: simple, one-step tasks"
visual:
  callout: "steps → answer"
  caption: Not answer → hope
  mono: true
  size: 40
notes: |
  Connect this to Session 1: the model predicts the next token. If the first tokens are the answer, there is no
  space to reason. If the first tokens are the steps, the answer is built on them.
```

```slide
type: code
title: "Debugging: reason before fixing"
lang: markdown
file: debug-step-by-step.md
steps:
  - caption: "Give the symptom and the code, as in Session 1."
    code: |
      This component should show the cart total,
      but it shows "0" after adding items.

      <code>
      ...the CartTotal component...
      </code>
  - caption: "Ask for the **reasoning first**: what happens, which line is wrong, then the fix."
    highlight: "8-11"
    code: |
      This component should show the cart total,
      but it shows "0" after adding items.

      <code>
      ...the CartTotal component...
      </code>

      Before you suggest a fix:
      1. Describe step by step what happens on each render.
      2. Find the exact line that causes the bug.
      3. Then show the fixed code.
notes: |
  The full prompt is in code/examples/01-chain-of-thought.md. Run it live with and without the "Before you suggest
  a fix" part and compare. The step-by-step answer usually explains the empty dependency array clearly.
```

```slide
type: cards
title: Three reasoning patterns
cards:
  - title: Reason first
    text: "\"Explain step by step, find the cause, *then* fix it.\" Best for debugging."
    icon: "1"
  - title: Plan first
    text: "\"Don't write code yet. Give me a plan and wait for approval.\" Best for features."
    icon: "2"
  - title: Self-check
    text: "\"Check your answer against each requirement: met or not met?\" Best after any answer."
    icon: "3"
    color: teal
notes: |
  Plan-first is the habit that saves the most time with coding agents later in this session.
```

::: ar
فكرة الـ chain-of-thought: نطلب من الموديل أن يشرح خطوات التفكير قبل الإجابة النهائية. لأنه يكتب token بعد token، كتابة الخطوات أولًا تساعده على الوصول لإجابة أصح.
ركّز على الأنماط الثلاثة: التفكير قبل الإصلاح، والخطة قبل الكود، والمراجعة الذاتية. جرّب مثال CartTotal أمام الطلاب مرة بدون "Before you suggest a fix" ومرة معها.
:::

```slide
type: section
title: Prompt templates
subtitle: Prompts as reusable code
notes: |
  Next: when a prompt is used again and again, especially inside an app, it becomes a template.
```

## Prompt templates

A **prompt template** is a prompt with **placeholders** for the parts that change, for example `{{code}}` or
`{{error}}`. You write the template once and fill it with different values each time.

You already did this by hand in the Session 1 assignment. In an app, templates live **in code**:

- they are saved in Git, so changes are tracked and can be undone,
- they are reviewed in pull requests like any other code,
- they can be tested: does every placeholder get a value?

### From string to template

The quick way, building the prompt by joining strings, works but is hard to read and easy to break:

```js title=bad-prompt.js
const prompt = "Explain this error: " + error + " in this code: " + code;
```

A template keeps the whole prompt readable, with clear delimiters:

```js title=prompts.js
import { fillTemplate } from "./template.js";

export const EXPLAIN_ERROR = `You are a patient React mentor.

I get this error:
<error>
{{error}}
</error>

In this code:
<code>
{{code}}
</code>

Explain in simple words why it happens, then show the fixed code.`;

export const explainErrorPrompt = (values) => fillTemplate(EXPLAIN_ERROR, values);
```

`fillTemplate()` is a few lines long (see `code/examples/02-templates/template.js`). The important detail: it
**throws an error if a value is missing**. A prompt that still contains `{{code}}` is sent to the model without
complaint, and you get a useless answer. Failing loudly finds the bug immediately.

```js title=template.js
export function fillTemplate(template, values = {}) {
  const names = [...template.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((m) => m[1]);
  const missing = names.filter((k) => !values[k]?.toString().trim());
  if (missing.length) throw new Error(`Missing value for: ${missing.join(", ")}`);
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => String(values[k]).trim());
}
```

### Testing templates

Tests for templates are short and cheap, because they don't call the model:

```js title=template.test.js
test("throws when a value is missing", () => {
  assert.throws(() => fillTemplate("{{a}} {{b}}", { a: "x" }), /Missing value for: b/);
});
```

Testing the model's *answers* is harder, because they vary. Common approaches are running a prompt against a set of
example inputs and checking the answers with code (for example, "is it valid JSON?", "is it under 50 words?").
That is called building an **eval**, and you can explore it in the course project's stretch goals.

```slide
type: code
title: From string to template
lang: javascript
file: prompts.js
steps:
  - caption: "Joining strings works, but it's hard to read and has no delimiters."
    code: |
      const prompt =
        "Explain this error: " + error +
        " in this code: " + code;
  - caption: "A **template** keeps the whole prompt readable, with `{{placeholders}}` and delimiters."
    highlight: "1-7"
    code: |
      export const EXPLAIN_ERROR = `You are a patient React mentor.

      <error>{{error}}</error>
      <code>
      {{code}}
      </code>
      Explain why it happens, then show the fixed code.`;
  - caption: "A function fills it, and **throws** if a value is missing."
    highlight: "9-10"
    code: |
      export const EXPLAIN_ERROR = `You are a patient React mentor.

      <error>{{error}}</error>
      <code>
      {{code}}
      </code>
      Explain why it happens, then show the fixed code.`;

      export const explainErrorPrompt = (values) =>
        fillTemplate(EXPLAIN_ERROR, values);
notes: |
  Show code/examples/02-templates live: run `node demo.js` to see a filled prompt and the "Missing value" error,
  then `node --test` to run the tests.
```

```slide
type: bullets
title: Why keep prompts in code?
items:
  - "**Versioned** in Git: every change is tracked and can be undone"
  - "**Reviewed** in pull requests like any other code"
  - "**Tested**: every placeholder gets a value"
  - "**Reused** across the app instead of copy-pasted"
visual:
  code: |
    test("missing value throws", () => {
      assert.throws(
        () => fill("{{a}} {{b}}", { a: "x" }),
        /Missing value for: b/
      );
    });
  lang: javascript
  file: template.test.js
notes: |
  Mention evals briefly: testing the model's answers over many example inputs. Students can try it as a project
  stretch goal.
```

::: ar
الـ prompt template هو prompt فيه أماكن فارغة مثل `{{code}}` نملؤها كل مرة بقيم مختلفة. في التطبيقات نضع الـ templates داخل الكود حتى تُحفظ في Git وتتم مراجعتها واختبارها.
نقطة مهمة: دالة `fillTemplate` يجب أن ترمي error لو قيمة ناقصة، لأن الـ prompt الناقص سيُرسل للموديل بدون أي تحذير وستكون الإجابة بلا فائدة.
شغّل `node demo.js` و `node --test` من مجلد `02-templates` أمام الطلاب.
:::

```slide
type: section
title: Structured output (JSON)
subtitle: Answers your code can use
notes: |
  When a human reads the answer, free text is fine. When your code uses it, you need structure.
```

## Structured output (JSON)

When a person reads the answer, free text is fine. When **your code** uses the answer (to fill a form, show a card,
save to a database) you need a predictable structure. JSON is the usual choice.

### Three steps

**1. Describe the exact format in the prompt.** Show the keys, the types and the allowed values. Say "return ONLY
JSON" so the model doesn't add "Sure! Here you go:" before it.

```text
Return ONLY a JSON object, with no text before or after it, in exactly this format:
{
  "title": "string",
  "price": number,
  "category": "electronics" | "clothing" | "home" | "other",
  "tags": ["string"]  (at most 5)
}
```

**2. Parse the answer carefully.** Models sometimes wrap JSON in ```` ```json ```` fences or add a sentence around it.
A small helper finds the object inside the text before calling `JSON.parse`.

**3. Validate it with a schema.** Valid JSON can still have the wrong shape: a price as `"199 EGP"` instead of `199`,
or a category you didn't allow. A schema library such as **zod** checks the shape and gives clear error messages:

```js title=schema.js
import { z } from "zod";

export const ProductSchema = z.object({
  title: z.string().min(1),
  price: z.number().positive(),
  category: z.enum(["electronics", "clothing", "home", "other"]),
  tags: z.array(z.string()).max(5),
});

const result = ProductSchema.safeParse(parsedJson);
if (!result.success) console.log(result.error.issues); // what is wrong, and where
```

### When validation fails

1. **Retry once**, and tell the model exactly what was wrong ("price: expected number, received string").
   This fixes most failures.
2. If it still fails, show the user a clear error. **Never** use unvalidated data.
3. Use a **low temperature** for structured output (Session 1).

The examples in `code/examples/03-structured-output` show five realistic answers: two pass and three fail with a
clear reason. `code/examples/06-llm-react-app/server/lib/json.js` shows the full parse → validate → retry loop.

::: deprecated Regex on free text → Structured output with a schema
#### What it is
Early AI features asked the model for a normal sentence ("The price is 350 pounds and it's in electronics") and then
pulled the values out with regular expressions or string splitting.

#### Why it's deprecated
It broke whenever the model changed its wording, which happens all the time. Models are now good at following a JSON
format, and most providers offer a **structured output** or **JSON mode** feature where you send a JSON Schema and
the API returns an object in that shape.

#### What replaced it
Ask for JSON with an exact format (or use the provider's structured output feature), then **validate** the result with
a schema in your own code.

```js
const result = ProductSchema.safeParse(JSON.parse(answer));
if (result.success) showProduct(result.data);
```

#### Where you'll still see it
Older tutorials and quick scripts. Even with a provider's JSON mode, keep your own validation: your code should never
trust data it didn't check.
:::

```slide
type: code
title: Getting JSON you can trust
lang: javascript
file: schema.js
steps:
  - caption: "**1. Prompt:** describe the exact format, and say \"ONLY JSON\"."
    code: |
      const FORMAT = `Return ONLY a JSON object in exactly this format:
      { "title": "string", "price": number,
        "category": "electronics" | "home" | "other",
        "tags": ["string"] }`;
  - caption: "**2. Schema:** the same shape, written with zod."
    highlight: "6-11"
    code: |
      const FORMAT = `Return ONLY a JSON object in exactly this format:
      { "title": "string", "price": number,
        "category": "electronics" | "home" | "other",
        "tags": ["string"] }`;

      const ProductSchema = z.object({
        title: z.string().min(1),
        price: z.number().positive(),
        category: z.enum(["electronics", "home", "other"]),
        tags: z.array(z.string()).max(5),
      });
  - caption: "**3. Validate** before using. On failure, retry once with the error message."
    highlight: "13-15"
    code: |
      const FORMAT = `Return ONLY a JSON object in exactly this format:
      { "title": "string", "price": number,
        "category": "electronics" | "home" | "other",
        "tags": ["string"] }`;

      const ProductSchema = z.object({
        title: z.string().min(1),
        price: z.number().positive(),
        category: z.enum(["electronics", "home", "other"]),
        tags: z.array(z.string()).max(5),
      });

      const result = ProductSchema.safeParse(parseJson(answer));
      if (result.success) showProduct(result.data);
      else retryWith(result.error.issues);
notes: |
  Run code/examples/03-structured-output/demo.js live (npm install first). It validates five realistic answers.
  Ask students to predict which ones fail before you run it.
```

```slide
type: compare
title: Valid JSON is not enough
left:
  label: Fails
  color: danger
  title: Valid JSON, wrong shape
  file: answer.json
  code: |
    {
      "title": "T-shirt",
      "price": "199 EGP",
      "category": "fashion",
      "tags": ["cotton"]
    }
right:
  label: Passes
  color: teal
  title: Matches the schema
  file: answer.json
  code: |
    {
      "title": "T-shirt",
      "price": 199,
      "category": "clothing",
      "tags": ["cotton"]
    }
notes: |
  The left answer is valid JSON, so JSON.parse works, but price is a string and "fashion" is not an allowed category.
  Without a schema, the bug would appear later, somewhere far away in the UI.
```

```slide
type: quiz
question: "The model returns valid JSON, but `price` is `\"199 EGP\"` instead of a number. What should your app do?"
options:
  - "Use it anyway; it's valid JSON"
  - "Retry once with the validation error, then show an error if it still fails"
  - "Ask the user to fix the JSON"
  - "Increase the temperature and try again"
answer: 1
explain: "Validate, retry once with the exact error, and never use data that doesn't match the schema."
notes: |
  Higher temperature makes answers more random, so it makes structured output worse, not better.
```

::: ar
عندما يستخدم الكود إجابة الموديل (وليس الإنسان)، نحتاج شكلًا ثابتًا مثل JSON. الخطوات ثلاثة: نصف الشكل المطلوب بدقة في الـ prompt، ثم نستخرج الـ JSON من الإجابة، ثم نتحقق منه بـ schema باستخدام zod.
وضّح أن JSON صحيح لا يعني بيانات صحيحة: السعر قد يأتي كنص "199 EGP" بدل رقم. عند الفشل نعيد المحاولة مرة واحدة مع رسالة الخطأ، ولا نستخدم بيانات لم نتحقق منها أبدًا.
:::

```slide
type: section
title: Coding agents and AI in the editor
subtitle: From suggestions to AI that edits your project
notes: |
  Now we move from chatting with AI to AI tools that work directly in the code.
```

## Coding agents and AI in the editor

AI tools for developers come in three levels. Each one gives the AI more freedom, and needs more care from you.

| Level | What it does | Examples of the category | Your job |
|---|---|---|---|
| **Inline completion** | Suggests the next lines as you type | autocomplete in VS Code, JetBrains IDEs | Accept or reject each suggestion |
| **Chat in the editor** | Answers questions about your open files, suggests edits | chat panels in the editor | Give context, review the diff |
| **Coding agent** | Plans a task, edits many files, runs commands and tests | agent modes in editors, terminal agents | Give a clear task, approve the plan, review everything |

Tool names change quickly; the categories are stable. Check which tools your team or company allows before you use
one with work code.

### Giving context to agents: project context files

Agents start every task knowing nothing about your project. Most tools read a **context file** in the repository at
the start of each task. Different tools use different file names (for example `AGENTS.md`, `CLAUDE.md`, or
`.github/copilot-instructions.md`), so check your tool's documentation. The content is the same idea everywhere:

- what the project is and which stack it uses,
- the commands to run, test and lint,
- code style rules ("function components only", "CSS modules"),
- the folder structure,
- rules the agent must follow ("don't add packages without asking", "never put secrets in front-end code").

A complete example is in `code/examples/04-agent-context/AGENTS.md`.

### Writing a good task for an agent

A good agent task is an RCTF prompt plus a **definition of done**:

```markdown title=task-prompt.md
Add a "Sort by" dropdown to the products page.

Context:
- Page: src/pages/Products/ProductsPage.jsx
- Products come from the Redux slice in src/store/productsSlice.js

Requirements:
1. Options: "Newest" (default), "Price: low to high", "Price: high to low".
2. Sorting happens on the client; don't change the API.
3. The selected option is kept in the URL as ?sort=price-asc.
4. Add tests for the sort function and for the dropdown.

When you're done:
- run npm test and npm run lint and fix any failures
- give me a short summary of the files you changed
```

### Working safely with agents

- **Start with a plan.** Ask the agent to describe its plan before it edits files (plan-first from section 1).
- **Small tasks.** One feature or fix per task. Big vague tasks produce big, hard-to-review changes.
- **Use Git.** Commit before you start, so you can see every change with `git diff` and undo if needed.
- **Review every change** as if a new team member wrote it (next section).
- **Watch the commands.** Agents can run terminal commands. Don't approve commands you don't understand,
  especially ones that delete files, install packages or touch production.
- **Keep secrets out.** Don't give agents access to real passwords, production databases or customer data.

```slide
type: cards
title: Three levels of AI in the editor
cards:
  - title: Inline completion
    text: "Suggests the next lines as you type. **You**: accept or reject each one."
    icon: "⇥"
  - title: Chat in the editor
    text: "Answers about your open files, suggests edits. **You**: give context, review the diff."
    icon: "?"
  - title: Coding agent
    text: "Plans, edits many files, runs commands. **You**: clear task, approve the plan, review all."
    icon: "▶"
    color: teal
notes: |
  Tool names change every few months; these categories don't. Mention that students must check which AI tools their
  company allows before using them on work code.
```

```slide
type: code
title: A context file for agents
lang: markdown
file: AGENTS.md
steps:
  - caption: "What the project is and how to run it."
    code: |
      # Project guide for AI coding agents

      ## Project
      ShopLite: React 19 + Vite front end, Express API in /server.

      ## Commands
      - npm run dev / npm test / npm run lint
  - caption: "**Rules** the agent must follow on every task."
    highlight: "9-16"
    code: |
      # Project guide for AI coding agents

      ## Project
      ShopLite: React 19 + Vite front end, Express API in /server.

      ## Commands
      - npm run dev / npm test / npm run lint

      ## Code style
      - Function components and hooks only
      - CSS modules for styling, no new UI libraries

      ## Rules
      - Do not add npm packages without asking
      - Write or update tests for every change
      - Never put API keys or secrets in front-end code
notes: |
  The full file is code/examples/04-agent-context/AGENTS.md. File names differ per tool (AGENTS.md, CLAUDE.md,
  copilot-instructions.md…); the idea is the same.
```

```slide
type: code
title: A good task for an agent
lang: markdown
file: task-prompt.md
steps:
  - caption: "Task and **exact files**, so the agent doesn't have to guess."
    code: |
      Add a "Sort by" dropdown to the products page.

      Context:
      - Page: src/pages/Products/ProductsPage.jsx
      - Products come from src/store/productsSlice.js
  - caption: "**Numbered requirements** you can check afterwards."
    highlight: "7-10"
    code: |
      Add a "Sort by" dropdown to the products page.

      Context:
      - Page: src/pages/Products/ProductsPage.jsx
      - Products come from src/store/productsSlice.js

      Requirements:
      1. Options: Newest (default), Price low-high, Price high-low
      2. Sort on the client; don't change the API
      3. Keep the choice in the URL: ?sort=price-asc
  - caption: "A **definition of done**: tests and lint pass, and a summary of changes."
    highlight: "12-14"
    code: |
      Add a "Sort by" dropdown to the products page.

      Context:
      - Page: src/pages/Products/ProductsPage.jsx
      - Products come from src/store/productsSlice.js

      Requirements:
      1. Options: Newest (default), Price low-high, Price high-low
      2. Sort on the client; don't change the API
      3. Keep the choice in the URL: ?sort=price-asc

      When you're done:
      - run npm test and npm run lint and fix any failures
      - summarise the files you changed
notes: |
  This is RCTF plus a definition of done. Point out that the code style rules aren't repeated here; they're in AGENTS.md.
```

```slide
type: bullets
title: Working safely with agents
items:
  - "**Plan first**: approve the plan before it edits files"
  - "**Small tasks**: one feature or fix at a time"
  - "**Commit first**: see every change with `git diff`, undo if needed"
  - "**Review every change** as if a new colleague wrote it"
  - "**Read commands** before approving them"
  - "**No secrets**: no real passwords, production data or customer data"
notes: |
  Give an example of a dangerous command an agent might suggest, such as deleting a folder or running a database
  migration against production. Approving commands you don't understand is the biggest risk with agents.
```

::: mistakes
- Giving an agent a huge vague task ("build the checkout") and accepting hundreds of changed lines without reading them.
- Not committing before the agent starts, so its changes can't be separated from yours.
- Approving every terminal command the agent suggests without reading it.
- Pasting production secrets or customer data into a chat or agent "so it can test".
:::

::: ar
أدوات الـ AI للمطورين ثلاثة مستويات: الإكمال التلقائي، والشات داخل الـ editor، والـ coding agents التي تعدّل ملفات كثيرة وتشغّل أوامر. كلما زادت حرية الأداة زادت مسؤوليتنا في المراجعة.
اشرح ملف السياق (مثل AGENTS.md أو CLAUDE.md): الموديل يبدأ كل مهمة بدون أي معرفة بالمشروع، والملف يعطيه القواعد والأوامر.
أهم نصائح الأمان: الخطة أولًا، مهام صغيرة، commit قبل البدء، مراجعة كل تغيير، وعدم الموافقة على أي أمر لا نفهمه.
:::

```slide
type: section
title: Reviewing AI-written code safely
subtitle: You are still responsible for every line
notes: |
  Agents and assistants write code fast. Reviewing it is now one of the most important developer skills.
```

## Reviewing AI-written code safely

AI-written code often **looks** professional and passes a quick test. That is exactly why it needs a careful review.
The most common problems fall into four groups.

### 1. Things that don't exist

Models can invent packages, functions, hooks and API options. Invented npm packages are a real **security risk**:
attackers publish malicious packages under names that AI tools tend to make up, so a developer who runs
`npm install` on a hallucinated name can install malware. Before adding a package, check it on npmjs.com: does it
exist, is it maintained, is it widely used, and is it the one you meant?

### 2. Security problems

| Problem | Example | Fix |
|---|---|---|
| Secrets in front-end code | `const API_KEY = "sk-live-…"` | Keep keys on the server (see next section) |
| XSS through raw HTML | `dangerouslySetInnerHTML={{ __html: review.text }}` | Render user text as text: `<p>{review.text}</p>` |
| Unencoded user input in URLs | `"/search?q=" + query` | `encodeURIComponent(query)` |
| Sensitive data in `localStorage` | tokens, personal data | Use secure, server-side sessions |

### 3. React mistakes

- `useEffect` without the right dependency array: runs on every render, or never updates.
- No cleanup: old requests overwrite new results.
- Index as `key`.
- No loading or error state; errors fail silently.
- A request on every keystroke, without a debounce.

### 4. Accessibility and quality

- `<div onClick>` instead of `<button>`; inputs without labels; images without `alt`.
- Code that does more than you asked, or that you don't understand.

### A review routine

1. **Read** the diff line by line. Ask the AI to explain anything you don't understand, then verify the explanation.
2. **Check** imports and APIs against official documentation.
3. **Run** it, including edge cases: empty input, errors, slow network.
4. **Use tools**: ESLint, TypeScript and tests catch many problems automatically.
5. **Use the checklist** in `code/tasks/01-review-ai-code/CHECKLIST.md`.

::: warning
Never use `dangerouslySetInnerHTML` with text that comes from users or from an API, unless it has been sanitised with
a trusted library. AI assistants often use it to "highlight" or "format" text. It is the most common XSS hole in
React apps.
:::

```slide
type: cards
title: What to look for
cards:
  - title: Doesn't exist
    text: "Invented packages, hooks or API options. Fake packages can be **malware**."
    icon: "?"
    color: danger
  - title: Security
    text: "Secrets in front-end code, raw HTML from users (XSS), unencoded URLs."
    icon: "!"
    color: danger
  - title: React mistakes
    text: "Wrong effect dependencies, no cleanup, index keys, no error state."
    icon: "⚛"
  - title: Accessibility
    text: "`<div onClick>`, missing labels and `alt`, code you don't understand."
    icon: "♿"
    color: teal
notes: |
  Explain package hallucination attacks simply: if many AI tools invent the same fake package name, an attacker can
  publish a package with that name, and developers who copy the install command get the attacker's code.
```

```slide
type: compare
title: Spot the problems
size: 12
left:
  label: AI wrote
  color: danger
  file: ReviewList.jsx
  code: |
    import { formatDistance } from "date-fns-pro";
    const API_KEY = "sk-live-4f9a8b7c";

    useEffect(() => {
      fetch(`${URL}?key=${API_KEY}`)
        .then((r) => r.json())
        .then((d) => setReviews(d.reviews));
    });

    <div dangerouslySetInnerHTML={{ __html: r.text }} />
right:
  label: Reviewed
  color: teal
  file: ReviewList.jsx
  code: |
    // no invented package: Intl.RelativeTimeFormat
    // no key here: the server holds it

    useEffect(() => {
      fetch(`/api/products/${id}/reviews`)
        .then(checkOk)
        .then((d) => setReviews(d.reviews))
        .catch(() => setError("Could not load"));
    }, [id]);

    <p>{r.text}</p>
notes: |
  Ask the group to find the problems on the left before you reveal the right side. There are five: an invented
  package, a secret in the client, a missing dependency array (infinite loop), no error handling, and XSS.
  The full files are in code/examples/05-review-ai-code.
```

```slide
type: lab
title: "Lab 1: Review AI-written code"
goal: An AI wrote a search box. Find every problem before it gets merged.
tasks:
  - "Open `code/tasks/01-review-ai-code/SearchBox.ai.jsx`"
  - "Review it with `CHECKLIST.md`"
  - "Fill in `findings.md`: line, problem, risk, fix"
  - "Find at least **six** problems (there are more)"
  - "**Bonus:** write the fixed component"
starter: code/tasks/01-review-ai-code/
done:
  - "Six or more findings"
  - "Each one has a risk and a fix"
  - "Ready to explain your top finding"
notes: |
  Pairs work well. After the lab, go round the room collecting one finding per pair until the list is complete.
  The model answer lists twelve problems: code/solutions/01-review-ai-code/findings.md.
```

::: lab Lab 1: Review AI-written code
Students review `SearchBox.ai.jsx` with the checklist and record each problem with its risk and a fix.
Model answer: `code/solutions/01-review-ai-code/findings.md` (twelve findings) and a fixed component,
`SearchBox.fixed.jsx`.

**The most important findings to make sure everyone sees:**
1. The imported highlighting package doesn't exist.
2. An admin token is hard-coded in front-end code.
3. `dangerouslySetInnerHTML` with the user's own query: a reflected XSS hole.
4. A request on every keystroke with no debounce and no cleanup.
:::

::: ar
كود الـ AI يبدو احترافيًا وقد ينجح في اختبار سريع، ولذلك يحتاج مراجعة دقيقة. المشاكل أربع مجموعات: أشياء غير موجودة (packages أو hooks مخترعة)، ومشاكل أمان، وأخطاء React، ومشاكل الـ accessibility.
اشرح خطر الـ packages المخترعة ببساطة: المهاجم قد ينشر package خبيثة بنفس الاسم الذي يخترعه الـ AI.
في اللاب الأول، اجمع من كل مجموعة مشكلة واحدة على السبورة حتى تكتمل القائمة، وتأكد أن الجميع رأى مشكلة الـ token ومشكلة `dangerouslySetInnerHTML`.
:::

```slide
type: section
title: Calling an LLM API from a React app
subtitle: AI features without leaking your keys
notes: |
  The last part: building an AI feature into a React app, the right way.
```

## Calling an LLM API from a React app

AI providers (Anthropic, OpenAI, Google and others) offer HTTP APIs: you send the messages from Session 1 and get the
model's answer back. To call an API you need an **API key**, which is like a password tied to your account and your
bill. Anyone who has the key can spend your money.

### The golden rule: the key never goes to the browser

Everything in a React app is sent to the user's browser, including environment variables such as
`VITE_API_KEY`, which Vite builds into the JavaScript bundle. Anyone can open DevTools and read them.

So a React app never calls the AI provider directly. It calls **your own server**, and the server calls the provider:

```text
React app  --POST /api/describe-->  your server  --HTTPS + API key-->  AI provider
            (no key, no prompt)      builds the prompt
                                     validates the answer
```

The server also:
- **keeps the prompt** private and in one place (templates from section 2),
- **validates the input** from the browser (length limits, required fields),
- **validates the output** with a schema (section 3),
- can add **rate limits** and logging, so one user can't run up a huge bill.

You will learn to build servers with Node.js and Express later in the track. In this course the server is provided
ready-made: `code/examples/06-llm-react-app`.

### The React side

From React's point of view, an AI feature is a normal API call with three states: **loading**, **error** and
**result**. AI calls are slower than most APIs (often a few seconds) so the loading state matters.

```jsx title=App.jsx
async function handleSubmit(e) {
  e.preventDefault();
  setLoading(true);
  setError(null);
  try {
    setResult(await describeProduct(form)); // POST /api/describe
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}
```

### The server side

```js title=server/index.js
app.post("/api/describe", async (req, res, next) => {
  try {
    const input = DescribeInput.parse(req.body);          // 1. validate what the browser sent
    const { data } = await completeJson({
      system: SYSTEM,
      user: describePrompt(input),                         // 2. fill the template
      schema: DescriptionSchema,                           // 3. validate the model's JSON
    });
    res.json(data);                                        // 4. send clean data to React
  } catch (err) {
    next(err);
  }
});
```

### Running the example

```bash
cd code/examples/06-llm-react-app
npm install
npm run dev
```

It works immediately with a **mock model** (no key, no cost). To use a real model, copy `.env.example` to `.env` and
choose a provider: Anthropic, OpenAI, or **Ollama**, which runs free open models on your own computer. The `.env` file
is in `.gitignore` and must never be committed.

### Cost, speed and limits

- You pay per token, for both the prompt and the answer. Long prompts and long answers cost more.
- Set a maximum answer length (`max_tokens`).
- Providers have rate limits; handle errors with a friendly message.
- Some apps **stream** the answer word by word for a better experience. That is a good next step after this course.

```slide
type: diagram
title: Where the API key lives
steps:
  - caption: "Wrong: the browser calls the AI provider with the key. Anyone can read it in DevTools."
    nodes:
      - { id: react, label: "React app (browser)", x: 0, y: 1.2, w: 3.2, style: accent }
      - { id: ai, label: "AI provider", x: 8.6, y: 1.2, w: 2.8, style: ink }
      - { id: key, label: "API key in the bundle", x: 0, y: 3.0, w: 3.2, style: danger }
    edges:
      - [react, ai, "key visible to everyone"]
  - caption: "Right: React calls your server; only the server knows the key and the prompt."
    nodes:
      - { id: react, label: "React app (browser)", x: 0, y: 1.2, w: 3.2, style: accent }
      - { id: server, label: "Your server", x: 4.3, y: 1.2, w: 3.2, style: teal }
      - { id: ai, label: "AI provider", x: 8.6, y: 1.2, w: 2.8, style: ink }
      - { id: key, label: "API key + prompt", x: 4.3, y: 3.0, w: 3.2, style: outline }
    edges:
      - [react, server, "POST /api/..."]
      - [server, ai, "HTTPS + key"]
      - [key, server, ""]
notes: |
  Watch the key move from the browser to the server as the slide morphs. Stress that VITE_ variables are not secret:
  Vite puts them into the JavaScript bundle that every visitor downloads.
```

```slide
type: bullets
title: What the server does
items:
  - "**Keeps the key** secret"
  - "**Keeps the prompt** in one place, as a template"
  - "**Validates input** from the browser"
  - "**Validates output** with a schema, retries once"
  - "**Limits use**: rate limits, max answer length"
visual:
  code: |
    app.post("/api/describe", async (req, res) => {
      const input = DescribeInput.parse(req.body);
      const { data } = await completeJson({
        user: describePrompt(input),
        schema: DescriptionSchema,
      });
      res.json(data);
    });
  lang: javascript
  file: server/index.js
notes: |
  Students build servers later in the track (Node.js + Express). Today the server is provided; they only need to
  understand what it does and why it exists.
```

```slide
type: code
title: The React side
lang: jsx
file: App.jsx
steps:
  - caption: "An AI feature is a normal API call with **three states**."
    code: |
      const [result, setResult] = useState(null);
      const [error, setError] = useState(null);
      const [loading, setLoading] = useState(false);
  - caption: "Call **your** API (never the provider), and always handle errors."
    highlight: "5-7"
    code: |
      async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
          setResult(await describeProduct(form));
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      }
  - caption: "AI calls take seconds: show the **loading** and **error** states clearly."
    highlight: "1-3"
    code: |
      <button disabled={loading}>
        {loading ? "Generating…" : "Generate copy"}
      </button>

      {error && <p role="alert">{error}</p>}
      {result && <ResultCard result={result} />}
notes: |
  Students will learn useState and forms properly in the React course. Today, focus on the three states and on
  calling our own API.
```

```slide
type: demo
title: An AI feature in a React app
steps:
  - "Start the example; it uses the **mock** model, no key needed"
  - "Generate copy for the example product"
  - "Open DevTools → Network: the browser only calls `/api/describe`"
  - "Set `MOCK_BAD_JSON=1` and show the retry (attempts: 2)"
  - "Optional: switch to a real provider or Ollama in `.env`"
terminal: |
  cd code/examples/06-llm-react-app
  npm install
  npm run dev

  # .env (copy from .env.example)
  LLM_PROVIDER=mock
  MOCK_BAD_JSON=1
notes: |
  In the Network tab, point out that the request goes to /api/describe on localhost, with no key and no prompt.
  The prompt and the key are only on the server. If you have a key or Ollama installed, switch providers and run it
  again with the same prompt.
```

::: demo An AI feature in a React app
1. `cd code/examples/06-llm-react-app`, `npm install`, `npm run dev`. Open the Vite URL.
2. Click **Generate copy**. Point out the loading state, then the result and the meta line (`mock · attempts: 1`).
3. Open DevTools → **Network**. Click the `describe` request: the body has only the product name and facts.
   No key, no prompt.
4. Stop the app, create `.env` from `.env.example`, set `MOCK_BAD_JSON=1`, restart. Generate again: the meta line
   shows `attempts: 2`. Open `server/lib/json.js` and show the retry message.
5. Clear the product name and submit: the server's input validation returns a friendly error.
6. *Optional:* set a real provider (or Ollama) in `.env` and compare a real answer with the mock.
:::

```slide
type: lab
title: "Lab 2: AI review summariser"
goal: The server route and the React UI are ready. You write the prompt layer.
tasks:
  - "Open `code/tasks/02-review-summarizer/server/prompts.js`"
  - "**TODO 1:** write the prompt template (RCTF, delimiters, exact JSON format)"
  - "**TODO 2:** write the zod schema that matches your format"
  - "Test: mixed reviews, all positive, all negative, one review"
  - "**Stretch:** try a real model; does your schema ever reject it?"
starter: code/tasks/02-review-summarizer/
done:
  - "Summary, pros, cons and sentiment appear"
  - "Your schema matches your format"
  - "No API key in the client"
notes: |
  The app shows a clear "Lab TODO" error until the template and schema are written. The mock model looks for
  <reviews> tags and the "pros" key, so remind students to use them. Solution: code/solutions/02-review-summarizer.
```

::: lab Lab 2: AI review summariser
Students write `SUMMARIZE_TEMPLATE` and `SummarySchema` in `server/prompts.js`. Everything else is provided.
Until both TODOs are done, the app shows a friendly "Lab TODO" message. Solution: `code/solutions/02-review-summarizer/`.

**Check while walking around:**
- The template has clear rules (only use what reviews say, length limits, max three pros and cons).
- The reviews are inside `<reviews>…</reviews>` delimiters.
- The format lists every key, and `sentiment` lists its three allowed values.
- The schema matches the format exactly (`z.enum` for sentiment, `.max(3)` for the lists).
:::

::: solution
```js title=server/prompts.js
export const SUMMARIZE_TEMPLATE = `Summarise the customer reviews for the product below.

Rules:
- Use only what the reviews say. Do not add opinions or facts of your own.
- summary: one or two sentences, at most 40 words.
- pros: at most 3 short points that customers liked.
- cons: at most 3 short points that customers disliked. Use an empty list if there are none.
- sentiment: "positive" if almost all reviews are happy, "negative" if most are unhappy, otherwise "mixed".

<product>{{product}}</product>
<reviews>
{{reviews}}
</reviews>

Return ONLY a JSON object in exactly this format:
{ "summary": "string", "pros": ["string"], "cons": ["string"], "sentiment": "positive" | "mixed" | "negative" }`;

export const SummarySchema = z.object({
  summary: z.string().min(10).max(400),
  pros: z.array(z.string()).max(3),
  cons: z.array(z.string()).max(3),
  sentiment: z.enum(["positive", "mixed", "negative"]),
});
```
:::

::: ar
القاعدة الذهبية: الـ API key لا يذهب للمتصفح أبدًا. أي شيء في تطبيق React يصل للمستخدم، حتى متغيرات `VITE_` تدخل في ملف الـ JavaScript ويمكن قراءتها من DevTools.
لذلك تطبيق React يكلّم السيرفر الخاص بنا، والسيرفر هو الذي يكلّم مزوّد الـ AI ومعه المفتاح والـ prompt. الطلاب سيتعلمون بناء السيرفر لاحقًا في كورس Node.js، واليوم السيرفر جاهز.
في الديمو، افتح تبويب Network ووضّح أن الطلب يحتوي فقط على اسم المنتج والمعلومات، بدون مفتاح وبدون prompt.
في اللاب الثاني، الطلاب يكتبون الـ template والـ schema فقط. ذكّرهم باستخدام `<reviews>` لأن الـ mock يبحث عنها.
:::

## Course project: Prompt Lab

The course project brings everything together. Students build **Prompt Lab**, a React app for writing prompt
templates, filling their variables, running them through the server, and validating JSON answers, with saved
templates and history.

- Brief, milestones and grading: `../project/README.md`
- Starter (server finished, client skeleton): `../project/starter/`
- Reference solution: `../project/reference/`

```slide
type: lab
label: Project
title: "Course project: Prompt Lab"
goal: Build a React app to write, run and reuse prompt templates, with validated JSON output.
tasks:
  - "List built-in and your own templates"
  - "Edit a template; one input per `{{placeholder}}`; live preview"
  - "Run it through the server; loading, error and result states"
  - "Validate JSON answers; show when a retry was needed"
  - "Save templates and the last 10 runs in `localStorage`"
  - "Add three templates of your own"
starter: project/starter/
done:
  - "Milestones 1–6 in the README"
  - "No API key in the client"
  - "5-minute presentation"
notes: |
  Show the reference app running for one minute so students can see the goal. Walk through the milestones in
  project/README.md and the grading table.
```

```slide
type: statement
text: "Reliable AI = **clear prompts** + **checked output** + **keys on the server**."
sub: Templates, schemas and review turn a clever demo into a feature you can ship.
big: "✓ ✓ ✓"
```

```slide
type: recap
items:
  - "Chain-of-thought: reason first, plan first, self-check"
  - "Templates: prompts in code, with placeholders and tests"
  - "Structured output: exact format, parse, validate, retry once"
  - "Agents: context file, small tasks, plan first, review every change"
  - "Review AI code for invented packages, secrets, XSS and React bugs"
  - "React → your server → AI provider. The key never goes to the browser"
notes: |
  Ask: "What is the one thing you'll check every time you use AI-written code from now on?"
  Then introduce the assignment and the project.
```

## Assignment

Students turn their Session 1 prompt library into **tested prompt templates**.
Full instructions: `code/assignments/prompt-templates/README.md`.

1. Three prompts from their library as templates with `{{placeholders}}` and a fill function each.
2. At least one template asks for JSON, with a matching zod schema.
3. Tests with `node --test`: placeholders, missing values, and the schema accepting one good and rejecting two bad answers.
4. A short reflection in `NOTES.md`.

::: discussion
1. Your company wants to add an "AI assistant" to its web app. What should run in the browser, and what on the server? Why?
2. A coding agent changed 40 files to finish a small task. What do you do?
3. When is it *not* worth asking for JSON output?
:::

::: quiz
1. What does chain-of-thought prompting ask the model to do?
2. Why should `fillTemplate()` throw an error when a value is missing?
3. Name the three steps for getting reliable JSON from a model.
4. Why must an API key never be in a `VITE_` environment variable?
5. Give three things to check when reviewing AI-written React code.
:::

::: answers
1. Work through the problem step by step (or make a plan) before giving the final answer.
2. A prompt with a leftover placeholder is still sent and answered, but the answer is useless; throwing finds the bug immediately.
3. Describe the exact format in the prompt; parse the JSON from the answer; validate it with a schema (and retry once on failure).
4. Vite builds `VITE_` variables into the JavaScript bundle that every visitor downloads, so anyone can read the key.
5. Any three of: imported packages exist; no secrets in front-end code; no `dangerouslySetInnerHTML` with user text;
   correct `useEffect` dependencies and cleanup; stable keys; loading and error states; accessible elements; you understand every line.
:::
