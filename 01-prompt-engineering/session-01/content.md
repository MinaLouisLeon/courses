---
track: React Track
course: Prompt Engineering
courseShort: Prompt Engineering
courseNo: "01"
session: 1
title: Introduction to Prompt Engineering
subtitle: Writing clear prompts that get useful answers, and using AI in everyday React work
glyph: ">_"
version: "1.0"
objectives:
  - Explain what a prompt is and name its parts (instructions, context, input, output format)
  - Describe how a large language model (LLM) produces text, and what tokens, context window and temperature mean
  - Write structured prompts with the **Role, Context, Task, Format** pattern
  - Choose between zero-shot and few-shot prompting
  - Improve a prompt step by step by testing and refining it
  - Use AI to write React components, explain errors and refactor code, and check the result
prerequisites:
  - Basic JavaScript and HTML
  - "Access to at least one AI assistant (ChatGPT, Claude, Gemini, Copilot Chat or similar)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: example prompts for every topic"
  - "`code/tasks/` and `code/solutions/`: Lab 1 (prompt makeover) and Lab 2 (AI-assisted component)"
  - "`code/assignments/`: personal prompt library"
outline:
  - What prompts are
  - How LLMs work
  - "Prompt structure: role, context, task, format"
  - Zero-shot vs few-shot prompting
  - Iterating on prompts
  - Using AI in a React workflow
flow:
  - "Warm-up: one bad prompt"
  - Prompts and LLMs
  - Prompt structure
  - Zero-shot and few-shot
  - "Lab 1: prompt makeover"
  - AI in React work
  - "Lab 2: AI-assisted component"
  - Quiz and recap
titleNotes: |
  Welcome the group. Ask: "Who used an AI assistant this week? For what?" Collect 3–4 answers on the board.
  Then ask: "Did it ever give you a wrong or useless answer?" Almost everyone will say yes. That is today's topic:
  most bad answers come from unclear prompts.
agendaNotes: |
  Six parts today. The first half explains what is happening inside the model. The second half is hands-on:
  writing better prompts and using them for real React tasks. There are two labs.
---

# Introduction to Prompt Engineering

**Prompt engineering** is the skill of writing instructions for an AI model so that it gives you a useful, correct and
consistent answer. For a front-end developer this matters in two ways:

1. **As a tool user:** you will use AI assistants every day to write components, explain errors and refactor code.
   Better prompts mean less time fixing bad answers.
2. **As a builder:** you will add AI features to React apps (search, summaries, product descriptions, chat).
   There the prompt is part of your code and must work reliably for every user.

This session builds the foundations. Session 2 covers advanced techniques and calling an AI model from a React app.

::: tip
Start with a quick warm-up. Write this prompt on the board: **"make a login page"**. Ask the group what is missing.
Expected answers: which framework, which fields, styling, validation, what happens on submit. Keep the list,
because you will come back to it in the "Prompt structure" section.
:::

::: ar
ابدأ بتمرين سريع: اكتب على السبورة "make a login page" واسأل الطلاب: ما المعلومات الناقصة؟
اجمع إجاباتهم واحتفظ بها، لأنك ستعود إليها في جزء "Prompt structure". الهدف أن يكتشف الطلاب بأنفسهم أن الإجابة السيئة غالبًا سببها سؤال غير واضح.
:::

```slide
type: section
title: What prompts are
subtitle: Everything you send to the model
notes: |
  First we define the word "prompt" properly. Many students think it is just "the question".
```

## What prompts are

A **prompt** is all the text you send to a language model to get a response. It is more than a question.
A complete prompt can contain four kinds of content:

| Part | What it is | Example |
|---|---|---|
| **Instructions** | What you want the model to do | "Write a React component that…" |
| **Context** | Background the model needs | "We use React 19, Vite and Tailwind." |
| **Input data** | The material to work on | a code snippet, an error message, a product list |
| **Output format** | How the answer should look | "Return only the code, in one file." |

Not every prompt needs all four, but when an answer is wrong, one of them is usually missing or unclear.

### Messages and roles

Modern chat models receive a prompt as a list of **messages**. Each message has a **role**:

- **system**: instructions that apply to the whole conversation (tone, rules, persona). In apps you build, you write it.
- **user**: what the person types.
- **assistant**: the model's earlier replies. They are sent back each time so the model "remembers" the conversation.

```json title=messages.json
[
  { "role": "system", "content": "You are a senior React developer. Answer briefly." },
  { "role": "user", "content": "What is the difference between props and state?" }
]
```

The model has no memory between requests. A chat app keeps the conversation going by sending the **whole
message history** with every new message. This is why very long chats become slow and expensive, and why the model
can "forget" things said at the very beginning (see *context window* below).

```slide
type: bullets
title: A prompt is more than a question
lead: Everything you send to the model is the prompt.
items:
  - "**Instructions**: what you want done"
  - "**Context**: background the model can't guess"
  - "**Input data**: the code, error or text to work on"
  - "**Output format**: how the answer should look"
visual:
  callout: "prompt = instructions + context + input + format"
  caption: When an answer is wrong, one of these is usually missing
  size: 26
notes: |
  Go through the four parts. Point back to the "make a login page" example: it has instructions only.
  No context, no input, no format, so the model has to guess everything else.
```

```slide
type: code
title: Prompts are sent as messages
lang: json
file: messages.json
steps:
  - caption: "The **user** message is what the person types."
    code: |
      [
        { "role": "user",
          "content": "Props vs state?" }
      ]
  - caption: "The **system** message sets rules for the whole conversation. In your own apps, you write it."
    highlight: "2-3"
    code: |
      [
        { "role": "system",
          "content": "You are a React tutor. Be brief." },
        { "role": "user",
          "content": "Props vs state?" }
      ]
  - caption: "Earlier **assistant** replies are sent back every time. The model has no memory between requests."
    highlight: "6-9"
    code: |
      [
        { "role": "system",
          "content": "You are a React tutor. Be brief." },
        { "role": "user",
          "content": "Props vs state?" },
        { "role": "assistant",
          "content": "Props come from the parent..." },
        { "role": "user",
          "content": "Show me an example." }
      ]
notes: |
  Key point: the model does not remember anything. The chat app sends the whole history every time.
  Students will use this exact structure in Session 2 when they call an AI API from React.
```

::: deprecated Completion-style prompts → Chat messages with roles
#### What it is
Early models such as GPT-3 (2020) were **completion models**: you gave them the beginning of a text and they continued
it. To get an answer you had to write a prompt that *looked like* the start of the answer, for example
`Q: What is JSX?\nA:`, and hope the model continued in the right way.

#### Why it's deprecated
Completion prompts were fragile. Small wording changes broke them, and there was no clean way to separate your rules
from the user's text. Providers moved to **instruction-tuned chat models**, which are trained to follow instructions.
OpenAI, for example, labelled its old Completions API as *legacy* in 2023 and recommends the chat-style APIs.

#### What replaced it
Chat models that take a list of messages with roles (`system`, `user`, `assistant`). You state the task directly,
and put permanent rules in the system message.

```json
[
  { "role": "system", "content": "You explain React concepts to beginners." },
  { "role": "user", "content": "What is JSX?" }
]
```

#### Where you'll still see it
Old tutorials and blog posts, some open-source base models, and code autocompletion in editors (which still works by
continuing the text around your cursor).
:::

::: ar
وضّح للطلاب أن الـ prompt ليس السؤال فقط، بل كل ما نرسله للموديل: التعليمات والسياق والبيانات وشكل الإجابة المطلوب.
نقطة مهمة جدًا: الموديل لا يتذكر أي شيء بين الطلبات، وتطبيق الشات يرسل المحادثة كاملة في كل مرة. سيستخدم الطلاب هذا الشكل (messages + roles) بأنفسهم في السيشن الثانية.
:::

```slide
type: section
title: How LLMs work
subtitle: Just enough theory to write better prompts
notes: |
  We don't need the maths. We need a mental model that explains why prompts work the way they do.
```

## How LLMs work

A **large language model (LLM)** is a program trained on a huge amount of text to do one thing: **predict the next
piece of text**. When you send a prompt, the model:

1. splits the text into **tokens**,
2. calculates how likely each possible next token is,
3. picks one, adds it to the text, and repeats until the answer is complete.

Everything the model "knows" comes from patterns in its training data plus what you put in the prompt.
It does not look things up (unless the app gives it a search tool), and it does not run your code.

### Key terms

**Tokens.** Models read and write in tokens, not words. A token is a common chunk of text: a short word, part of a
longer word, a space or a symbol. In English, one token is roughly ¾ of a word on average, and code usually needs more
tokens than prose. Providers charge per token, and limits are measured in tokens.

**Context window.** The maximum number of tokens the model can handle in one request: your prompt, the conversation
history, attached files *and* the answer together. Modern models have large windows, but if a chat grows past the
limit the app has to drop or summarise older messages. Very long prompts also make it more likely that details in the
middle are missed.

**Temperature.** A setting (usually 0 to 1 or 0 to 2) that controls randomness when picking the next token. Low
temperature gives more predictable answers (good for code and data extraction). Higher temperature gives more variety
(good for brainstorming names or marketing text). Chat apps choose it for you; in your own apps you set it.

**Knowledge cutoff.** The model only learned from text up to a certain date. It may not know about the newest version
of a library unless you give it the details in the prompt or the app gives it search.

### What this means for you

| Because the model… | …you should |
|---|---|
| predicts likely text | give clear instructions, so the "likely" answer is the one you want |
| only knows what is in the prompt and its training | paste the relevant code, versions and error messages |
| can produce confident but wrong text (*hallucination*) | verify facts, APIs and package names, and run the code |
| gives different answers each time | test a prompt several times before you trust it |
| has a knowledge cutoff | state library versions and paste current docs when it matters |

::: warning
**Hallucination** means the model writes something that sounds right but is false: a React hook that doesn't exist, an
npm package with a made-up name, or a wrong explanation said with total confidence. The model is not "lying". It is
producing likely-looking text. Always check AI output against documentation and by running it.
:::

```slide
type: diagram
title: How an LLM writes an answer
steps:
  - caption: Your prompt is split into tokens.
    nodes:
      - { id: prompt, label: "Your prompt", x: 0, y: 1.2, style: outline }
      - { id: tok, label: "Tokens", x: 3.3, y: 1.2, style: mist }
    edges:
      - [prompt, tok, "split"]
  - caption: The model scores every possible next token.
    nodes:
      - { id: prompt, label: "Your prompt", x: 0, y: 1.2, style: outline }
      - { id: tok, label: "Tokens", x: 3.3, y: 1.2, style: mist }
      - { id: model, label: "LLM", x: 6.6, y: 1.2, style: ink }
    edges:
      - [prompt, tok, "split"]
      - [tok, model, ""]
  - caption: It picks one token, adds it, and repeats until the answer is done.
    nodes:
      - { id: prompt, label: "Your prompt", x: 0, y: 1.2, style: outline }
      - { id: tok, label: "Tokens", x: 3.3, y: 1.2, style: mist }
      - { id: model, label: "LLM", x: 6.6, y: 1.2, style: ink }
      - { id: next, label: "Next token", x: 9.9, y: 1.2, style: accent }
      - { id: loop, label: "Add to text, repeat", x: 6.6, y: 3.2, w: 3.0, style: teal }
    edges:
      - [prompt, tok, "split"]
      - [tok, model, ""]
      - [model, next, "most likely"]
      - [next, loop, ""]
      - [loop, model, ""]
notes: |
  Click through the three steps. The key message: the model writes one token at a time, choosing what is
  most likely given everything before it. It is a very good pattern-matcher, not a database and not a compiler.
```

```slide
type: cards
title: Four terms you need
cards:
  - title: Tokens
    text: "Chunks of text the model reads and writes. About ¾ of a word on average. You pay per token."
    icon: "T"
  - title: Context window
    text: "The most tokens one request can hold: prompt, history, files and answer together."
    icon: "[ ]"
  - title: Temperature
    text: "Randomness. Low for code and data, higher for creative text."
    icon: "°"
  - title: Knowledge cutoff
    text: "The model only learned up to a date. Give it current versions and docs."
    icon: "⏱"
    color: teal
notes: |
  One card per click. For tokens, if you have internet, show a tokenizer page (search "tokenizer" for your provider)
  and paste a sentence and a line of JSX, so students see that code costs more tokens.
```

```slide
type: bullets
title: Limits to keep in mind
items:
  - "**Hallucinations**: confident answers that are simply wrong"
  - "**Non-deterministic**: the same prompt can give different answers"
  - "**Out of date**: may not know the newest library versions"
  - "**Blind to your project**: it only sees what you paste"
visual:
  callout: "Trust, but verify"
  caption: Run the code, check the docs, read every line
  size: 40
notes: |
  Give a real example of a hallucination, for example an assistant suggesting a hook such as `useFetch`
  as if it were built into React. It isn't. Ask students to share their own examples.
```

::: ar
لا نحتاج للرياضيات هنا، فقط فكرة بسيطة: الموديل يتوقع الكلمة (token) التالية الأكثر احتمالًا، واحدة بعد الأخرى.
اشرح المصطلحات الأربعة (tokens, context window, temperature, knowledge cutoff) بأمثلة من حياتهم.
ركّز على الـ hallucination: الموديل قد يخترع hook أو package غير موجود ويقوله بثقة كاملة، لذلك يجب دائمًا التحقق وتشغيل الكود.
:::

```slide
type: quiz
question: "You need the model to extract data into the **same JSON format** every time. Which temperature is best?"
options:
  - "A high temperature, for more creativity"
  - "A low temperature, for more predictable output"
  - "Temperature doesn't affect the output"
  - "The highest temperature the API allows"
answer: 1
explain: "Low temperature makes the model pick the most likely tokens, so output is more consistent. Good for code and data."
notes: |
  Quick check. Ask students to answer with their fingers (1–4) before you reveal.
```

```slide
type: section
title: "Prompt structure: role, context, task, format"
subtitle: A simple pattern for clear prompts
notes: |
  Now the practical part. This pattern alone fixes most bad prompts.
```

## Prompt structure: role, context, task, format

A reliable way to write a clear prompt is to cover four things. We call it **RCTF**:

| | Question it answers | Example |
|---|---|---|
| **Role** | Who should the model act as? | "You are a senior React developer who writes accessible UI." |
| **Context** | What does it need to know? | "Our app uses React 19 + Vite, function components and plain CSS modules." |
| **Task** | What exactly should it do? | "Write a `LoginForm` component with email and password fields and client-side validation." |
| **Format** | What should the answer look like? | "Return one `.jsx` file and one `.module.css` file. No explanations." |

The role is the least important part with modern models. Context, task and format do most of the work.

### Before and after

A vague prompt:

```text title=vague-prompt.txt
make a login page
```

The same request, structured:

```markdown title=structured-prompt.md
You are a senior React developer who writes accessible, simple code.

Context:
- React 19 with Vite, function components only
- Styling with CSS modules, no UI library
- The form will call an existing function: login(email, password) that returns a Promise

Task:
Write a LoginForm component with:
- email and password fields with visible labels
- validation: email format, password at least 8 characters
- an error message under each invalid field
- a submit button that is disabled while login() is running

Format:
Return two files, LoginForm.jsx and LoginForm.module.css, each in its own code block.
No explanation before or after the code.
```

### More tips

- **Use delimiters** to separate instructions from data: triple quotes, code fences or XML-style tags such as
  `<code>…</code>`. This stops the model from confusing your code or text with your instructions.
- **Say what to do, not only what not to do.** "Use function components" works better than "don't use classes".
- **Be specific about constraints**: versions, libraries allowed, length, tone, browser support.
- **Ask for clarifying questions** on big tasks: "Before you write code, ask me any questions you need answered."
- **One task per prompt** when the task is complex. Split "build the whole page" into smaller steps.
- **No magic phrases.** Tricks like "you will get a tip" or "this is very important" are not a substitute for clear
  context. Modern models respond best to plain, specific instructions.

```slide
type: cards
title: "Role, Context, Task, Format"
cards:
  - title: Role
    text: "Who the model should act as. *You are a senior React developer…*"
    icon: "R"
  - title: Context
    text: "What it can't guess: versions, libraries, existing code, the goal."
    icon: "C"
  - title: Task
    text: "Exactly what to do, with clear requirements."
    icon: "T"
  - title: Format
    text: "How the answer should look: files, code only, a list, JSON."
    icon: "F"
    color: teal
notes: |
  One card per click. Mention that the role matters least with modern models; context and format matter most.
```

```slide
type: compare
title: The same request, two prompts
left:
  label: Vague
  title: "make a login page"
  items:
    - Which framework? Which version?
    - Which fields? Which validation?
    - How should it look?
    - What happens on submit?
    - Code only, or with explanation?
right:
  label: Structured
  title: RCTF prompt
  items:
    - "**Role**: senior React developer"
    - "**Context**: React 19 + Vite, CSS modules, existing `login()`"
    - "**Task**: email + password, validation, errors, disabled button"
    - "**Format**: two files, code only"
notes: |
  Bring back the warm-up list from the board. Every question on the left is answered on the right.
```

```slide
type: code
title: Building an RCTF prompt
lang: markdown
file: structured-prompt.md
steps:
  - caption: "Start with the **task**: what exactly should be built?"
    code: |
      Write a LoginForm component with:
      - email and password fields with visible labels
      - validation: email format, password at least 8 characters
      - a submit button that is disabled while login() is running
  - caption: "Add the **context** the model can't guess."
    highlight: "1-4"
    code: |
      Context:
      - React 19 with Vite, function components only
      - Styling with CSS modules, no UI library
      - The form calls an existing login(email, password) Promise

      Write a LoginForm component with:
      - email and password fields with visible labels
      - validation: email format, password at least 8 characters
      - a submit button that is disabled while login() is running
  - caption: "Add a **role** and the output **format**. Now the answer is predictable."
    highlight: "1,13-14"
    code: |
      You are a senior React developer who writes accessible code.

      Context:
      - React 19 with Vite, function components only
      - Styling with CSS modules, no UI library
      - The form calls an existing login(email, password) Promise

      Write a LoginForm component with:
      - email and password fields with visible labels
      - validation: email format, password at least 8 characters
      - a submit button that is disabled while login() is running

      Format: two files, LoginForm.jsx and LoginForm.module.css.
      Code only, no explanation.
notes: |
  Build it up step by step. After the last step, paste the full prompt into an assistant live and show the result.
  The full prompt is in code/examples/02-rctf-login-form.md.
```

```slide
type: bullets
title: More ways to make prompts clearer
items:
  - "**Delimiters**: wrap code or data in code fences or `<tags>`"
  - "**Positive instructions**: say what to do, not only what to avoid"
  - "**Constraints**: versions, allowed libraries, length, tone"
  - "**Clarifying questions**: \"Ask me what you need before coding\""
  - "**One task at a time** for big jobs"
  - "**No magic phrases**: clear context beats tricks"
notes: |
  Spend most time on delimiters and clarifying questions. These two are the most useful in daily coding work.
```

::: mistakes
- Writing only the task ("fix this") without the code, the error or the expected behaviour.
- Pasting a whole project into the chat. Give only the relevant files and say what they are.
- Not saying the versions. The model may answer for an older React or a different router version.
- Asking for "the best" solution. Say what "best" means for you: simplest, fastest, most accessible…
:::

::: ar
هذا أهم جزء في السيشن. نمط RCTF: الدور (Role)، السياق (Context)، المهمة (Task)، الشكل (Format).
ارجع لقائمة الأسئلة من تمرين البداية ووضّح أن كل سؤال فيها تمت الإجابة عليه في الـ prompt المنظم.
نبّه الطلاب أن عبارات مثل "هذا مهم جدًا" أو "سأعطيك مكافأة" لا تغني عن سياق واضح ومحدد.
:::

```slide
type: section
title: Zero-shot vs few-shot prompting
subtitle: Showing the model examples of what you want
notes: |
  Next: when instructions are not enough, show examples.
```

## Zero-shot vs few-shot prompting

**Zero-shot** means asking the model to do a task with instructions only, no examples. This works well for common
tasks the model has seen many times: explaining code, writing a standard component, summarising text.

**Few-shot** means including a few examples of input and the output you expect. The model copies the pattern.
Use it when:

- the output must follow **your** style or format (commit messages, test names, product descriptions),
- the task is unusual, or instructions alone keep giving the wrong shape,
- you need the same structure every time (for example, data you will parse in code).

### Example: commit messages in a team format

```markdown title=few-shot-commit-messages.md
Write a commit message for the change below. Follow the format of the examples exactly.

Change: added a loading spinner to the product list
Commit: feat(products): show spinner while products load

Change: fixed the cart total ignoring discounts
Commit: fix(cart): apply discounts before calculating total

Change: renamed Button prop "type" to "variant"
Commit: refactor(button): rename type prop to variant

Change: added an empty state to the search results page
Commit:
```

Expected answer: `feat(search): add empty state to results page`.

### Tips for good examples

- Two to five examples are usually enough.
- Make the examples **varied**, so the model learns the pattern, not one specific case.
- Make sure every example is **correct**: the model will copy mistakes too.
- Keep the same layout in every example (same labels, same order).

```slide
type: compare
title: Zero-shot vs few-shot
left:
  label: Zero-shot
  color: accent
  title: Instructions only
  items:
    - "Fast to write"
    - "Good for common tasks: explain, summarise, standard code"
    - "Output style can vary"
right:
  label: Few-shot
  color: teal
  title: Instructions + examples
  items:
    - "The model copies your pattern"
    - "Good for your own format or style"
    - "Consistent output you can parse"
notes: |
  Neither is "better". Start zero-shot. If the output shape is wrong or inconsistent, add examples.
```

```slide
type: code
title: "Few-shot: teach the format by example"
lang: markdown
file: few-shot-commit-messages.md
steps:
  - caption: "Zero-shot: the model writes a commit message in **its own** style."
    code: |
      Write a commit message for this change:
      added an empty state to the search results page
  - caption: "Few-shot: give **examples** of your team's format, then the new input."
    highlight: "3-10"
    code: |
      Write a commit message. Follow the examples exactly.

      Change: added a loading spinner to the product list
      Commit: feat(products): show spinner while products load

      Change: fixed the cart total ignoring discounts
      Commit: fix(cart): apply discounts before calculating total

      Change: renamed Button prop "type" to "variant"
      Commit: refactor(button): rename type prop to variant

      Change: added an empty state to the search results page
      Commit:
notes: |
  Try both versions live. The zero-shot answer will be a long sentence. The few-shot answer will match the
  team format, something like "feat(search): add empty state to results page".
```

::: ar
الـ zero-shot يعني تعليمات فقط بدون أمثلة، والـ few-shot يعني أن نعطي الموديل أمثلة قليلة (من 2 إلى 5) فيقلد نفس الشكل.
جرّب المثالين أمام الطلاب (رسائل الـ commit) ليروا الفرق بأنفسهم. نبههم أن الموديل سيقلد الأخطاء أيضًا، لذلك يجب أن تكون الأمثلة صحيحة ومتنوعة.
:::

```slide
type: section
title: Iterating on prompts
subtitle: Write, test, improve
notes: |
  Good prompts are rarely written in one try. Treat them like code.
```

## Iterating on prompts

A good prompt is usually the result of several attempts. Treat a prompt like code: write it, run it, look at the
result, and improve it.

1. **Write** a first version with RCTF.
2. **Run** it, ideally more than once, because answers vary.
3. **Evaluate** the answer against what you needed. What is wrong, missing or extra?
4. **Refine** the prompt to fix *that specific problem*, then run it again.

### Common problems and fixes

| Problem in the answer | Change to the prompt |
|---|---|
| Too long, too much explanation | "Code only." / "Answer in 3 bullet points." |
| Uses the wrong library or old syntax | State versions and allowed libraries in the context |
| Ignores part of the task | Put requirements in a numbered list |
| Different format every time | Give an exact format or a few-shot example |
| Makes things up | Paste the real code or docs; allow "I don't know" |
| Solves a different problem | Restate the goal and paste the input data between delimiters |

### Refine in the chat, or start again?

Inside a chat you can correct the model ("use CSS modules instead of Tailwind"). This is quick, but long chats
collect mistakes and wrong assumptions. When the conversation goes in circles, **start a new chat** with an improved
prompt that includes everything you learned.

For prompts you will reuse (in an app, or a team prompt library), keep a short **prompt log**: the prompt version, what
you tested, and what changed. You will build one in this session's assignment.

```slide
type: diagram
title: The prompt improvement loop
steps:
  - caption: Write a first version, then run it.
    nodes:
      - { id: write, label: "Write", x: 0, y: 0, style: accent }
      - { id: run, label: "Run", x: 4.2, y: 0, style: ink }
    edges:
      - [write, run, ""]
  - caption: Look at the answer, change one thing, and run again.
    nodes:
      - { id: write, label: "Write", x: 0, y: 0, style: accent }
      - { id: run, label: "Run", x: 4.2, y: 0, style: ink }
      - { id: eval, label: "Evaluate", x: 4.2, y: 2.4, style: outline }
      - { id: refine, label: "Refine", x: 0, y: 2.4, style: teal }
    edges:
      - [write, run, ""]
      - [run, eval, "read the answer"]
      - [eval, refine, "what's wrong?"]
      - [refine, run, "try again"]
notes: |
  Stress "change one thing at a time", like debugging. If you change five things at once you don't know what helped.
```

```slide
type: bullets
title: Common fixes
items:
  - "Too long? Add **\"Code only\"** or a length limit"
  - "Wrong library or syntax? State **versions** in the context"
  - "Skipped a requirement? Use a **numbered list**"
  - "Different format each time? Give an **exact format** or examples"
  - "Going in circles? **Start a new chat** with a better prompt"
notes: |
  These five fixes solve most problems students will meet this week.
```

```slide
type: lab
title: "Lab 1: Prompt makeover"
goal: Rewrite five weak prompts using RCTF, test them, and record what changed.
tasks:
  - "Open `code/tasks/01-prompt-makeover/worksheet.md`"
  - "Run each weak prompt in your AI assistant and note what goes wrong"
  - "Rewrite it with **Role, Context, Task, Format**"
  - "Run the new prompt twice and compare the answers"
  - "Write one line: which change helped the most?"
starter: code/tasks/01-prompt-makeover/
done:
  - "Five rewritten prompts"
  - "Notes on before and after"
  - "Ready to share your best one"
notes: |
  Pairs work well. After the lab, ask 2–3 pairs to show their best before/after on the screen.
  Model answers are in code/solutions/01-prompt-makeover/.
```

::: lab Lab 1: Prompt makeover
Students rewrite five weak prompts with RCTF, test both versions, and note what improved.
The worksheet is in `code/tasks/01-prompt-makeover/worksheet.md` and model answers are in
`code/solutions/01-prompt-makeover/worksheet.md`.

**What to look for while walking around:**
- Context includes versions and libraries.
- Requirements are listed one per line, not in one long sentence.
- The format line says exactly what to return.
- Students run the prompt more than once.
:::

::: ar
اشرح أن كتابة الـ prompt مثل كتابة الكود: نكتب، نجرّب، نقيّم، ثم نحسّن. وغيّر شيئًا واحدًا في كل مرة مثل الـ debugging.
لو المحادثة بدأت تدور في دوائر، الأفضل فتح محادثة جديدة بـ prompt أفضل.
في اللاب الأول، اجعل الطلاب يعملون في مجموعات من اثنين، وفي النهاية اطلب من مجموعتين أو ثلاث عرض أفضل مثال لديهم.
:::

```slide
type: section
title: Using AI in a React workflow
subtitle: Components, errors and refactoring
notes: |
  Now we apply everything to real front-end work.
```

## Using AI in a React workflow

AI assistants are most useful for front-end developers in three everyday jobs. For each one, the quality of the answer
depends on what you give the model.

### 1. Writing components

Give the model the **contract** of the component: its props, what it renders, states (loading, empty, error),
styling approach and accessibility needs. If your project has an existing component to copy the style from, paste it.

```markdown title=prompt-product-card.md
You are a React developer. Our project uses React 19, Vite and CSS modules.

Write a ProductCard component.
Props: { title: string, price: number, imageUrl: string, inStock: boolean, onAdd: () => void }
Requirements:
1. Show the image with a meaningful alt text, the title and the price formatted as EGP.
2. If inStock is false, show "Out of stock" and disable the button.
3. The button text is "Add to cart" and calls onAdd.
4. Use semantic HTML (article, h3, button).

Format: ProductCard.jsx and ProductCard.module.css in separate code blocks. No explanation.
```

### 2. Explaining errors

Paste the **exact error**, the **code** around it, and what you were trying to do. A screenshot of a red screen is not
enough; copy the text.

```markdown title=prompt-explain-error.md
I'm learning React. I get this error in the browser console:

"Warning: Each child in a list should have a unique "key" prop."

Here is the component:
<code>
function ProductList({ products }) {
  return <ul>{products.map((p) => <li>{p.title}</li>)}</ul>;
}
</code>

Explain in simple words why this happens and show the fixed code.
```

Asking for an *explanation* (not only a fix) helps you learn and makes it easier to spot a wrong answer.

### 3. Refactoring

Say **what kind** of change you want and what must stay the same: "Same behaviour, same props, split into smaller
components" or "Convert this class component to a function component with hooks".

```markdown title=prompt-refactor.md
Refactor the component below.
Goals: split it into smaller components, remove the duplicated JSX, keep the same props and behaviour.
Do not add new libraries. Return the new files and a short list of what changed.

<code>
...paste the component here...
</code>
```

### Always check the result

The AI's answer is a **first draft** from a fast but careless colleague. Before you use it:

- Read every line. Do you understand it? If not, ask the model to explain.
- Run it. Does it actually work in your project?
- Check imports and package names. Do they exist? Are they already in your project?
- Check accessibility: labels, alt text, buttons that are real `<button>` elements.
- Never paste secrets (API keys, passwords, customer data) into an AI chat.

Session 2 goes deeper into reviewing AI-written code safely.

```slide
type: cards
title: Three everyday jobs for AI
cards:
  - title: Write components
    text: "Give the contract: props, states, styling, accessibility. Paste a similar component."
    icon: "</>"
  - title: Explain errors
    text: "Paste the exact error text, the code and what you expected. Ask *why*, not just *fix*."
    icon: "!"
    color: danger
  - title: Refactor
    text: "Say what to change and what must stay the same: props, behaviour, libraries."
    icon: "↻"
    color: teal
notes: |
  One card per click. For each, ask the group: "What would you need to paste?"
```

```slide
type: code
title: A prompt for a component
lang: markdown
file: prompt-product-card.md
steps:
  - caption: "Context and task: which project, which component."
    code: |
      You are a React developer. Our project uses React 19, Vite and CSS modules.

      Write a ProductCard component.
  - caption: "The **contract**: exact props and requirements as a numbered list."
    highlight: "4-9"
    code: |
      You are a React developer. Our project uses React 19, Vite and CSS modules.

      Write a ProductCard component.
      Props: { title, price, imageUrl, inStock, onAdd }
      Requirements:
      1. Show the image with alt text, the title and the price in EGP.
      2. If inStock is false, show "Out of stock" and disable the button.
      3. The button text is "Add to cart" and calls onAdd.
      4. Use semantic HTML (article, h3, button).
  - caption: "The **format**: which files, code only."
    highlight: "11"
    code: |
      You are a React developer. Our project uses React 19, Vite and CSS modules.

      Write a ProductCard component.
      Props: { title, price, imageUrl, inStock, onAdd }
      Requirements:
      1. Show the image with alt text, the title and the price in EGP.
      2. If inStock is false, show "Out of stock" and disable the button.
      3. The button text is "Add to cart" and calls onAdd.
      4. Use semantic HTML (article, h3, button).

      Format: ProductCard.jsx and ProductCard.module.css. Code only.
notes: |
  This is the prompt students will use in Lab 2. The full version is in code/examples/05-react-component.md.
```

```slide
type: demo
title: Explain an error with AI
steps:
  - "Run the broken list in `code/examples/react-demo` and open the console"
  - "Copy the **exact** warning text"
  - "Paste the warning **and** the component into the assistant"
  - "Ask: *explain why* and show the fix"
  - "Apply the fix and confirm the warning is gone"
terminal: |
  cd code/examples/react-demo
  npm install
  npm run dev
  # open the URL, then DevTools > Console
notes: |
  The demo app shows a list without keys, so React prints the "unique key" warning.
  Show a bad prompt first ("my list is broken"), then the good one with the error and the code.
```

::: demo Explain an error with AI
1. `cd code/examples/react-demo`, `npm install`, `npm run dev`, open the URL and DevTools → Console.
2. Point out the warning: *Each child in a list should have a unique "key" prop.*
3. First try a weak prompt: "my React list is broken, help". Show the vague answer.
4. Then paste the prompt from `code/examples/06-explain-error.md` with the exact warning and the component.
5. Apply the fix (`key={p.id}`), save, and show that the warning has gone.
6. Ask the group: *why `p.id` and not the array index?* (Index keys break when the list is reordered or filtered.)
:::

```slide
type: compare
title: Refactoring with AI
size: 11
left:
  label: Before
  color: danger
  title: Repeated JSX
  file: ProductInfo.jsx
  code: |
    function ProductInfo({ product }) {
      return (
        <dl>
          <div className="row">
            <dt>Price</dt><dd>{product.price}</dd>
          </div>
          <div className="row">
            <dt>Stock</dt><dd>{product.stock}</dd>
          </div>
        </dl>
      );
    }
right:
  label: After
  color: teal
  title: Same output, no repetition
  file: ProductInfo.jsx
  code: |
    const Row = ({ label, value }) => (
      <div className="row">
        <dt>{label}</dt><dd>{value}</dd>
      </div>
    );
    function ProductInfo({ product }) {
      return (
        <dl>
          <Row label="Price" value={product.price} />
          <Row label="Stock" value={product.stock} />
        </dl>
      );
    }
notes: |
  The prompt for this is in code/examples/07-refactor.md. Point out that the prompt said
  "keep the same props and behaviour". Without that, the model often changes things you didn't ask for.
```

```slide
type: bullets
title: Before you use AI-written code
items:
  - "**Read** every line, and ask for an explanation if you don't understand it"
  - "**Run** it in your project"
  - "**Check** imports and packages: do they exist?"
  - "**Check** accessibility: labels, alt text, real buttons"
  - "**Never** paste secrets, passwords or customer data"
visual:
  callout: "AI = first draft"
  caption: A fast but careless colleague. You are still responsible for the code.
  size: 40
notes: |
  This is the most important habit of the session. Session 2 has a full checklist for reviewing AI code.
```

```slide
type: lab
title: "Lab 2: AI-assisted component"
goal: Use an RCTF prompt to generate a `ProductCard`, then review and fix the result.
tasks:
  - "Open the starter app in `code/tasks/02-ai-product-card/`"
  - "Read `SPEC.md` and write an RCTF prompt for the component"
  - "Generate the component with your AI assistant"
  - "Review it with `REVIEW-CHECKLIST.md` and fix every problem"
  - "Show three cards in `App.jsx`, one of them out of stock"
starter: code/tasks/02-ai-product-card/
done:
  - "Three cards render correctly"
  - "Every checklist item is ticked"
  - "No warnings in the console"
notes: |
  Students must review the AI code, not just paste it. Ask them to note at least one thing they had to fix.
  A reference solution and a sample prompt are in code/solutions/02-ai-product-card/.
```

::: lab Lab 2: AI-assisted component
Students write an RCTF prompt from `SPEC.md`, generate a `ProductCard` component, then review and fix it using
`REVIEW-CHECKLIST.md`. Starter: `code/tasks/02-ai-product-card/`. Reference solution and sample prompt:
`code/solutions/02-ai-product-card/`.

**Typical problems students will find in AI output:**
- `alt` text missing or just "image".
- Price shown as a plain number instead of formatted EGP.
- A `<div onClick>` instead of a real `<button>`.
- The button not disabled when out of stock.
- Extra libraries imported that are not in the project (`classnames`, an icon pack…).
:::

::: solution
```jsx title=ProductCard.jsx
import styles from "./ProductCard.module.css";

const egp = new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP" });

export default function ProductCard({ title, price, imageUrl, inStock, onAdd }) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={imageUrl} alt={title} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.price}>{egp.format(price)}</p>
      {!inStock && <p className={styles.out}>Out of stock</p>}
      <button className={styles.button} type="button" onClick={onAdd} disabled={!inStock}>
        Add to cart
      </button>
    </article>
  );
}
```
:::

::: ar
هنا نطبق كل ما سبق على شغل الفرونت إند الحقيقي: كتابة components، وشرح الأخطاء، والـ refactoring.
في الديمو، ابدأ بـ prompt ضعيف مثل "my list is broken" ثم استخدم الـ prompt الجيد الذي يحتوي على نص الخطأ والكود، ليرى الطلاب الفرق.
أهم عادة نريد بناءها: كود الـ AI هو مسودة أولى فقط. يجب قراءة كل سطر وتشغيله والتأكد من الـ packages والـ accessibility، وعدم لصق أي بيانات سرية أبدًا.
في اللاب الثاني، تأكد أن كل طالب راجع الكود وأصلح مشكلة واحدة على الأقل، ولم يكتفِ بالنسخ واللصق.
:::

```slide
type: quiz
question: "An AI assistant suggests `import { useFetch } from \"react\"`. What should you do?"
options:
  - "Use it. AI assistants know React well"
  - "Check the React docs: React has no built-in `useFetch` hook"
  - "Install a package called `useFetch` and try again"
  - "Ask the AI if it is sure, and trust its answer"
answer: 1
explain: "This is a hallucination. Check official docs and run the code. Don't install packages the AI invents."
notes: |
  This connects the "How LLMs work" section with the React workflow. Asking the AI "are you sure?" is not
  verification; the docs and running the code are.
```

```slide
type: statement
text: "A clear prompt is **context + task + format**, then **you** check the result."
sub: That's the skill we'll build on in Session 2.
big: "RCTF"
```

```slide
type: recap
items:
  - "A prompt is everything you send: instructions, context, input and format"
  - "LLMs predict the next token; they can be confidently wrong"
  - "RCTF: Role, Context, Task, Format"
  - "Few-shot examples teach the model your format"
  - "Iterate: change one thing, test again"
  - "AI code is a first draft: read it, run it, check it"
notes: |
  Ask each student to say one thing they will do differently the next time they use an AI assistant.
  Then introduce the assignment.
```

## Assignment

Students build a **personal prompt library**: five reusable prompts for tasks they do often, each tested and logged.
Full instructions are in `code/assignments/prompt-library/README.md`, with a template file.

**Requirements:**
1. Five prompts, each using RCTF, for five different front-end tasks (for example: new component, explain error,
   write tests, refactor, write documentation).
2. At least one prompt uses few-shot examples.
3. Each prompt has a short log: two test runs, what was wrong, what you changed.
4. Placeholders for the parts that change, written as `{{like_this}}`.

These prompts become prompt templates in Session 2.

::: discussion
1. When would you choose *not* to use an AI assistant for a coding task?
2. Your AI-written component works, but you don't understand part of it. Should you commit it? Why or why not?
3. What information should you never paste into an AI chat at work?
:::

::: quiz
1. Name the four parts a complete prompt can contain.
2. What is a token, and why does it matter?
3. What does a low temperature do?
4. What is the difference between zero-shot and few-shot prompting?
5. Give two things you should check before using AI-written code.
:::

::: answers
1. Instructions, context, input data, output format.
2. A chunk of text (about ¾ of a word on average). Models read and write tokens; limits and prices are counted in tokens.
3. Makes output more predictable and consistent.
4. Zero-shot gives instructions only; few-shot also includes examples of input and expected output.
5. Any two of: read and understand every line, run it, check imports and packages exist, check accessibility,
   make sure no secrets were shared.
:::
