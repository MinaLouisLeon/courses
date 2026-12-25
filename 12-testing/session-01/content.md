---
track: React Track
course: "Functional Documentation & Unit Testing"
courseShort: FT
courseNo: "12"
session: 1
title: Functional Documentation & Unit Testing
subtitle: Requirements a team can build and check, unit tests that catch real bugs, and a pipeline that ties them together
glyph: "✓"
version: "1.0"
variants: [jest, vitest]
objectives:
  - Write functional documentation that developers, testers and the business all use - goal, scope, business rules, user stories, use cases, acceptance criteria
  - Write user stories in the "As a … I want … so that …" form, check them with INVEST, and split stories that are too big
  - Structure a use case with actors, preconditions, a main flow, alternative flows, exceptions and postconditions
  - Define acceptance criteria in Given/When/Then with real values and boundaries, so each one becomes a test
  - Practise test-driven development (red, green, refactor) and compare it with writing tests afterwards
  - Structure unit tests in four phases (setup, exercise, verify, teardown) with hooks, builders and test doubles
  - Write unit tests that are fast, independent, repeatable and exact, and measure them with coverage and mutation testing
  - Trace every acceptance criterion to passing tests and run documentation checks and tests in continuous integration
prerequisites:
  - "Course 06 (TypeScript) and Course 09 (Node.js): TypeScript modules run by Node.js"
  - "React Session 5 (Testing): the test runner basics; Course 10 (Code Style)"
  - "Course 11 (Docker): ShopLite milestone 8"
materials:
  - "`slides.pptx`: presentation deck (Jest and Vitest versions)"
  - "`code/jest/` and `code/vitest/`: the same project for each runner; `npm install`, then `npm test` and `npm run ci`"
  - "`code/*/docs/returns/FEATURE.md`: the returns spec used all session; `docs/templates/` for new features"
  - "`code/*/examples/`: five examples, from a vague draft to a CI pipeline"
  - "`code/*/tasks/` and `solutions/`: write a spec, build it test-first, fix a flaky suite (`npm run task`)"
  - "`code/*/homework/`: document and test your own ShopLite's checkout; the reference is `shoplite/` milestone 9, part 1"
outline:
  - Functional Requirements Documentation
  - Unit Testing Fundamentals
  - Integration of Testing and Documentation
flow:
  - "Why functional docs; goal, scope, rules; user stories, INVEST, splitting; use cases; acceptance criteria in Given/When/Then; example 01; task 01"
  - "What a unit test is; the runner; TDD vs test-after (example 02); setup, exercise, verify, teardown; hooks, builders, doubles, time, tables (example 03); best practices, coverage and mutation (example 04); tasks 02 and 03"
  - "Acceptance criteria as tests: IDs, traceability, living documentation; continuous integration and continuous testing; the pipeline (example 05); ShopLite milestone 9; homework"
titleNotes: |
  Two skills that belong together. Documentation says what the software must do; tests prove that it does. When each
  acceptance criterion in the spec has a test with its name, and the pipeline checks both on every change, the spec
  can't quietly go out of date and the tests can't quietly miss a rule.
agendaNotes: |
  One running case all session: ShopLite's new returns policy. We specify it, build it test-first, and wire it into
  CI. Three tasks: write a spec, build from a spec with TDD, and repair a test suite that only passes on its author's
  computer. Tasks 02 and 03 are graded by mutation testing: the student's tests must catch planted bugs.
---

# Functional Documentation & Unit Testing

The shop owner says: "Customers keep phoning about returns. Can we let them do it on the website?" Before anyone
writes code, someone has to answer questions the owner never thought about. For how many days? Counted from what, in
which time zone? Can opened headphones come back? Who pays the delivery? When does the money arrive? Every question
left open becomes a guess in the code. Some guesses are wrong, and they're found by customers.

**Functional documentation** writes the answers down in a form the whole team can use: the business can check it,
developers can build from it, and testers can check against it. **Unit tests** check, in milliseconds, that each
rule does what the documentation says, every time the code changes. This session builds both for ShopLite's returns
policy, then joins them: every acceptance criterion has a test with its ID, and a CI pipeline fails if either side
falls behind.

::: ar
يطلب صاحب المتجر أن يتمكن العملاء من إرجاع المنتجات عبر الموقع، وقبل كتابة أي كود يجب الإجابة عن أسئلة لم يفكر فيها: كم يوماً؟ محسوبة من متى وبأي منطقة زمنية؟ هل تُقبل السماعات المفتوحة؟ من يدفع رسوم التوصيل؟ ومتى يصل المبلغ؟ كل سؤال يبقى بلا إجابة يتحول إلى تخمين داخل الكود. التوثيق الوظيفي (functional documentation) يكتب هذه الإجابات بشكل يستخدمه الفريق كله: يراجعه أصحاب العمل، ويبني منه المطورون، ويختبر عليه المختبرون. أما اختبارات الوحدة (unit tests) فتتحقق في أجزاء من الثانية من أن كل قاعدة تعمل كما هو موثق عند كل تعديل. في هذه الجلسة نبني الاثنين لسياسة الإرجاع في ShopLite، ثم نربطهما: لكل معيار قبول (acceptance criterion) اختبار يحمل رقمه، ومسار CI يفشل إذا تأخر أحدهما عن الآخر.
:::

```slide
type: cards
title: "Today: say it, then prove it"
cards:
  - title: "Document"
    text: "Rules, stories, a use case, acceptance criteria with real values."
    icon: "✎"
  - title: "Test first"
    text: "Red, green, refactor: each criterion becomes a test."
    icon: "◉"
    color: teal
  - title: "Test well"
    text: "Four phases, doubles, fixed time; tests that catch real bugs."
    icon: "✓"
  - title: "Connect"
    text: "IDs in test names, a traceability report, CI on every push."
    icon: "⇄"
notes: |
  Ask: who has built a feature, shown it, and heard "that's not what I meant"? That gap is what functional documentation closes.
```

## Functional Requirements Documentation

### What functional documentation is

**Functional requirements** say what the system does: "a return can be requested until the end of the 14th day
after delivery". **Non-functional requirements** say how well: "checking a request takes under 50 ms", "the page
works with a keyboard". Functional documentation records the first kind, with enough of the second to build it.

It serves several readers at once. The business checks that the rules are theirs. Developers build from it without
guessing. Testers derive their checks from it. Support answers customers from it. A new teammate learns the feature
from it. The format matters less than these qualities: it's **specific** (numbers and names, no "reasonable" or
"fast"), **complete enough** (the edge cases are decided, not left to the code), and **kept current** (it lives
next to the code and changes in the same pull request).

A lightweight feature spec, like `docs/returns/FEATURE.md`, has these parts:

| Part | Answers | Returns example |
|---|---|---|
| Goal | Why build it, for whom, how we'll know it worked | Fewer support calls; refunds on a known date |
| Scope | What's in, and what's explicitly out | Exchanges and courier booking: later |
| Business rules (BR-…) | The policy, one rule per line, with its numbers | BR-1: 14 calendar days after delivery, counted in Cairo |
| User stories (US-…) | Who needs what, and why | As a customer, I want to return items online… |
| Use case (UC-…) | The interaction step by step, including what goes wrong | UC-1 Request a return: 7 steps, 2 alternatives, 3 exceptions |
| Acceptance criteria | When each story is done, as examples that can be tested | RET-02: delivered 1 Dec, requested 16 Dec → refused, last day 15 Dec |
| Non-functional requirements | Speed, security, accessibility, with numbers | NFR-3: the rules don't depend on the server's clock |
| Glossary, open questions | Shared words; what's still undecided, and who decides | "Business day" = Sunday to Thursday |

Every item has an ID (BR-1, US-2, RET-07). IDs let a test, a pull request or a bug report point at exactly one
requirement, and let a script check that nothing was forgotten.

### User stories and their role in functional documentation

A **user story** describes a need from the point of view of the person who has it:

> As a **customer**, I want to **return items from a delivered order online**, so that **I don't have to call
> support and wait on the phone**.

The three parts each do a job. *Who* reminds the team whose problem it is. *What* is the capability, not a design
("a form with three dropdowns" is a design). *So that* is the reason, and the reason is what lets the team find a
better solution or cut scope sensibly. A story is deliberately short: Ron Jeffries' **three Cs** describe it as a
**Card** (the sentence), a **Conversation** (the team and the business working out the details) and a
**Confirmation** (the acceptance criteria that say when it's done). The story is a reminder of a conversation; the
acceptance criteria are where its result is written down.

**INVEST** is a checklist for a story that is ready to build: **I**ndependent (buildable without another story),
**N**egotiable (a goal, not a contract), **V**aluable (someone gains), **E**stimable (the team can size it),
**S**mall (fits in an iteration), **T**estable (you can say when it's done).

**Splitting.** A story that isn't small enough is split along a line that still gives value, never into
"front end" and "back end". Common splits: by rule ("returns within the window" first, "the hygiene exception"
next), by happy path then exceptions, by data (card refunds, then wallet refunds), by role (customer, then staff).
A large group of related stories is an **epic** ("Returns and refunds").

**Priority.** MoSCoW is enough for most teams: **M**ust, **S**hould, **C**ould, **W**on't (this time). "Won't" is
the important one: it's the scope you agreed not to build.

| Weak story | Problem | Better |
|---|---|---|
| "The system should support returns." | No user, no reason, not testable | As a customer, I want to return items online, so that I don't have to call support |
| "As a developer, I want a returns table." | A task, not a need | Part of US-1's work, not a story |
| "As a user, I want returns, refunds, exchanges and pick-up." | An epic, not a story | Four stories, prioritised |
| "As a customer, I want a refund quickly." | "Quickly" can't be checked | …to know how much and by which date (RET-12: 7 business days) |

### Use cases and their structure

A **use case** describes one interaction between an **actor** and the system, step by step, to reach one goal,
including everything that can go wrong. Stories say *what and why*; use cases say *how the conversation goes*. They
are useful wherever the flow is longer than one step or the failure paths matter: checkout, returns, sign-up,
payments. The structure (after Ivar Jacobson and Alistair Cockburn):

| Part | Meaning | UC-1 Request a return |
|---|---|---|
| Actor | Who starts it; secondary actors it uses | Customer; the email service |
| Goal | What the actor wants | Send items back and know the refund |
| Preconditions | True before it starts | Signed in, owns the order |
| Trigger | What starts it | "Return items" on an order |
| Main flow | The numbered steps when all goes well | 1. selects… 2. lists… … 7. saves and emails |
| Alternative flows | Other paths that still succeed, numbered from the step they leave | 5a. Cash on delivery: ask for the wallet number |
| Exceptions | Failures, and what the system does | 4a. Rules broken: show every problem, save nothing; 7a. Email fails: keep the return, retry later |
| Postconditions | True after success | Saved, refund scheduled, email sent |

Write steps as *actor does / system does* pairs, in the user's language, with no buttons or database tables in them
("the system checks the request against BR-1 to BR-4", not "a POST to /api/returns"). The exceptions are where use
cases earn their keep: exception 7a ("the return is kept if the email fails") changed the code in this session's
service, which had first let an email failure cancel the whole request.

A **use case diagram** (UML) shows actors as stick figures and use cases as ovals; it's an overview of who does
what, not a substitute for the written flow.

### Acceptance criteria definition

**Acceptance criteria** are the conditions a story must meet to be accepted. The most useful form is a concrete
example in **Given / When / Then**, from behaviour-driven development:

```text
RET-02 A return after 14 days is refused (US-1, BR-1)
  Given an order delivered on 2026-12-01 (Cairo)
  When  the customer requests a return on 2026-12-16
  Then  the request is refused with "window-closed" and the last day, 2026-12-15
```

**Given** is the starting situation, **When** is one action, **Then** is an observable result; **And** adds more of
any of them. Good criteria:

- **Use real values.** "On 2026-12-16, refused; last day 2026-12-15" settles whether day 14 counts. "Within 14 days"
  doesn't.
- **Sit on the boundaries.** Day 14 and day 15; 30 minutes and 31; 999 and 1,000 EGP. Bugs live at the edges.
- **Describe results, not implementation.** "Refused with window-closed", not "the validator throws".
- **Cover every rule.** Each business rule is checked by at least one criterion; each story has at least one.
- **Are testable.** No "works correctly", "fast", "user-friendly", "etc."

Some criteria read better as a **rule list** ("the email contains the return number, the total, the method and the
date"); that's fine as long as each item can be checked. Acceptance criteria are specific to one story; the
**Definition of Done** applies to every story (reviewed, tested, documented, deployed to staging).

**Example mapping** (Matt Wynne) is a fast way to find them with the business: 25 minutes, four colours of cards.
Yellow for the story, blue for each rule, green for an example of each rule, red for a question nobody can answer
yet. Many reds: the story isn't ready.

The repository's `scripts/check-docs.mjs` checks a spec the way a reviewer would: stories in the right form, a
complete use case, Given/When/Then in order, no vague words in results or rules, every rule and story covered, IDs
unique. Example 01 runs it on a first draft: 16 problems.

::: deprecated Big up-front requirements documents → lightweight specs that live with the code
#### What it is
A Software Requirements Specification (IEEE 830 style): one large document written and signed off before
development, often in Word, with "the system shall…" sentences numbered by the hundred.

#### Why it's deprecated
It's out of date the week after sign-off, nobody reads it whole, and it's separate from the code and the tests, so
nobody notices when they disagree. IEEE 830 itself was replaced in 2011 by ISO/IEC/IEEE 29148, which describes
requirements as information that evolves rather than one document.

#### What replaced it
Small feature specs with stories, use cases and acceptance criteria, in the repository (`docs/`) or the issue
tracker, changed in the same pull request as the code, with criteria traced to tests.

#### When you'll still see it
Contracts with fixed scope, government tenders, and regulated domains (medical devices, aviation), where a signed
specification is a legal requirement; even there, teams keep it current with the same traceability.
:::

::: deprecated Requirements in email threads and meeting notes → one reviewed spec per feature
#### What it is
"The decision is in the thread from March": rules spread across chats, emails and slides.

#### Why it's deprecated
Nobody can find the latest decision, two people remember it differently, and the code becomes the only record.

#### What replaced it
One spec per feature, with an owner and a status, and open questions listed in it until they're answered.

#### When you'll still see it
Everywhere, on a busy day. The habit that fixes it: every decision made in a chat is copied into the spec, by the
person who made it, before the chat ends.
:::

::: task Task 01: write the spec for order cancellation
`tasks/01-spec/README.md` has the shop owner's voice note about cancelling orders, and `FEATURE.md` already has the
agreed business rules BR-1 to BR-6 (cancellable while pending or packed; a 25 EGP fee for packed orders; free within
30 minutes; card refunds within 3 business days, nothing for cash on delivery; the coupon released; the stock
returned). Write three user stories, use case UC-1 "Cancel an order", and at least eight acceptance criteria
CAN-01, CAN-02… in Given/When/Then that together check every rule, including whether exactly 30 minutes is free.
`npm run task tasks/01-spec` checks the structure; the class compares the content.
:::

::: solution
`solutions/01-spec/FEATURE.md`: US-1 Cancel my order, US-2 Get my money back, US-3 Keep stock and coupons right (as
the store manager), UC-1 with five steps, one alternative (cash on delivery) and two exceptions (shipped, already
cancelled), and ten criteria. The ones students most often miss:

```text
CAN-03 Free within 30 minutes, even when packed (US-1, BR-3)
  Given a packed card order
  When  the customer cancels it 5 minutes, exactly 30 minutes, or 31 minutes after ordering
  Then  the fee is 0, 0 and 25 EGP

CAN-08 Cash on delivery: no fee, no refund (US-2, BR-2, BR-4)
  Given a packed cash-on-delivery order placed 2 hours ago
  When  it is cancelled
  Then  the fee is 0, the refund is 0 and there is no refund date
```

The voice note says "within half an hour": whether 30:00 is inside is a decision, and the criterion records it. The
note also never says what happens to a packed cash order's fee; BR-4 does ("pay no fee"). Discuss the questions the
voice note left open, and who should answer them.
:::

::: ar
المتطلبات الوظيفية تصف ما يفعله النظام، والمتطلبات غير الوظيفية تصف مدى جودته مثل السرعة وإمكانية الوصول. والمواصفة الخفيفة للميزة تتكون من: الهدف، والنطاق وما هو خارجه، وقواعد العمل (business rules) بأرقامها، وقصص المستخدم (user stories)، وحالة الاستخدام (use case)، ومعايير القبول (acceptance criteria)، ولكل عنصر رقم تعريف. قصة المستخدم تُكتب بصيغة "بصفتي ... أريد ... حتى ..."، ونتحقق من جاهزيتها بمعايير INVEST، ونقسّم القصص الكبيرة حسب القاعدة أو المسار أو البيانات لا حسب الواجهة والخادم. حالة الاستخدام تصف التفاعل خطوة بخطوة: الفاعل والهدف والشروط المسبقة والمسار الرئيسي والمسارات البديلة والاستثناءات والنتيجة. ومعايير القبول تُكتب بصيغة Given/When/Then بقيم حقيقية وعلى الحدود (اليوم الرابع عشر والخامس عشر)، وبنتائج يمكن ملاحظتها دون كلمات مبهمة مثل "بشكل صحيح" أو "بسرعة"، بحيث يتحول كل معيار إلى اختبار.
:::

```slide
type: section
title: Functional Requirements Documentation
subtitle: Goal and scope, business rules, user stories, use cases, and acceptance criteria you can test
```

```slide
type: diagram
title: One spec, many readers
steps:
  - caption: "The business checks it, developers build from it, testers check against it, support answers from it."
    nodes:
      - { id: spec, label: "FEATURE.md: rules, stories, use case, criteria", x: 3.3, y: 1.2, w: 5.2, h: 0.9, style: accent }
      - { id: biz, label: "Business: are these our rules?", x: 0.2, y: 0.1, w: 3.6, h: 0.8, style: mist }
      - { id: dev, label: "Developers: what to build", x: 8.1, y: 0.1, w: 3.6, h: 0.8, style: mist }
      - { id: qa, label: "Tests: what to check", x: 0.2, y: 2.5, w: 3.6, h: 0.8, style: teal }
      - { id: sup, label: "Support: what to tell customers", x: 8.1, y: 2.5, w: 3.6, h: 0.8, style: mist }
    edges:
      - [biz, spec]
      - [spec, dev]
      - [spec, qa]
      - [spec, sup]
notes: |
  Open code/*/docs/returns/FEATURE.md and scroll through the parts. Point out the IDs: BR-1, US-1, UC-1, RET-01.
```

```slide
type: compare
title: "From a vague request to a rule"
left:
  label: "First draft"
  color: accent
  title: "Can't be built or checked"
  items:
    - "Returns are allowed for a reasonable time"
    - "Some products can't be returned"
    - "The refund is processed quickly"
right:
  label: "Business rules"
  color: teal
  title: "One rule, one number"
  items:
    - "BR-1: until the end of the 14th day after delivery, in Cairo"
    - "BR-4: opened audio products, for a change of mind"
    - "BR-7: within 7 business days (Sunday to Thursday)"
notes: |
  Run node scripts/check-docs.mjs examples/01-requirements/bad-spec.md: 16 problems, including "reasonable" and "quickly".
```

```slide
type: code
title: "A user story"
lang: text
file: docs/returns/FEATURE.md
steps:
  - caption: "**Who, what, why**: the reason lets the team find a better solution or cut scope."
    code: |
      ### US-1 Request a return

      As a customer,
      I want to return items from a delivered order online,
      so that I don't have to call support and wait on the phone.
  - caption: "**Confirmation**: priority and the acceptance criteria that say when it's done."
    code: |
      Priority: must. Acceptance criteria: RET-01 to RET-08.
notes: |
  The three Cs: Card (the sentence), Conversation (where the details are worked out), Confirmation (the criteria).
```

```slide
type: diagram
title: "INVEST: is the story ready?"
steps:
  - caption: "Six questions before a story goes into an iteration."
    nodes:
      - { id: i, label: "Independent: buildable alone", x: 0.3, y: 0.5, w: 3.6, h: 0.9, style: mist }
      - { id: n, label: "Negotiable: a goal, not a design", x: 4.1, y: 0.5, w: 3.6, h: 0.9, style: mist }
      - { id: v, label: "Valuable: someone gains", x: 7.9, y: 0.5, w: 3.6, h: 0.9, style: teal }
      - { id: e, label: "Estimable: the team can size it", x: 0.3, y: 2.0, w: 3.6, h: 0.9, style: mist }
      - { id: sm, label: "Small: fits in an iteration", x: 4.1, y: 2.0, w: 3.6, h: 0.9, style: mist }
      - { id: t, label: "Testable: done can be checked", x: 7.9, y: 2.0, w: 3.6, h: 0.9, style: teal }
notes: |
  Split big stories by rule, by path (happy then exceptions), by data or by role; never into "front end" and "back end".
```

```slide
type: diagram
title: "Use case UC-1: Request a return"
steps:
  - caption: "**Main flow**: the customer and the system take turns until the goal is reached."
    nodes:
      - { id: a, label: "1. Select Return items", x: 0.2, y: 0.4, w: 3.6, h: 0.8, style: mist }
      - { id: b, label: "3. Choose items, reasons", x: 4.1, y: 0.4, w: 3.6, h: 0.8, style: mist }
      - { id: c, label: "4. Check rules BR-1–4", x: 8.0, y: 0.4, w: 3.6, h: 0.8, style: accent }
      - { id: d, label: "5. Show refund", x: 8.0, y: 1.8, w: 3.6, h: 0.8, style: accent }
      - { id: e, label: "6. Confirm", x: 4.1, y: 1.8, w: 3.6, h: 0.8, style: mist }
      - { id: f, label: "7. Save, email", x: 0.2, y: 1.8, w: 3.6, h: 0.8, style: teal }
    edges:
      - [a, b]
      - [b, c]
      - [c, d]
      - [d, e]
      - [e, f]
  - caption: "**Exceptions** are where use cases earn their keep: each one is a decision."
    nodes:
      - { id: c, label: "4. Check rules", x: 0.4, y: 0.4, w: 3.4, h: 0.8, style: accent }
      - { id: x1, label: "4a. Show every problem, save nothing", x: 4.4, y: 0.4, w: 7.0, h: 0.8, style: mist }
      - { id: f, label: "7. Email", x: 0.4, y: 1.8, w: 3.4, h: 0.8, style: teal }
      - { id: x2, label: "7a. Email fails: keep the return, retry later", x: 4.4, y: 1.8, w: 7.0, h: 0.8, style: mist }
    edges:
      - [c, x1]
      - [f, x2]
notes: |
  Exception 7a changed the code: the first version of service.ts let a failed email throw away the whole return.
```

```slide
type: code
title: "Acceptance criteria: Given, When, Then"
lang: gherkin
file: docs/returns/FEATURE.md
steps:
  - caption: "**Real values on the boundary**: day 15 is refused, and the answer names day 14."
    code: |
      RET-02 A return after 14 days is refused (US-1, BR-1)
        Given an order delivered on 2026-12-01 (Cairo)
        When  the customer requests a return on 2026-12-16
        Then  the request is refused with "window-closed" and the last day, 2026-12-15
  - caption: "**The time-zone question, decided**: delivered 00:30 on 2 December in Cairo."
    code: |
      RET-03 Days are counted in Cairo (US-1, BR-1)
        Given an order delivered at 2026-12-01T22:30Z, 00:30 on 2 December in Cairo
        When  the customer requests a return on 16 December, on a server in any zone
        Then  the request is accepted, with 2026-12-16 as the last day
notes: |
  Ask what a developer in UTC would have guessed for RET-03 without it. A server in UTC sees 1 December and refuses on the 16th.
```

```slide
type: cards
title: "Good acceptance criteria"
cards:
  - title: "Real values"
    text: "Dates, amounts, names: no \"within a reasonable time\"."
    icon: "#"
  - title: "Boundaries"
    text: "Day 14 and 15; 30 and 31 minutes; 999 and 1,000."
    icon: "↔"
    color: teal
  - title: "Results, not code"
    text: "\"Refused with window-closed\", not \"the validator throws\"."
    icon: "◎"
  - title: "Full coverage"
    text: "Every rule and every story has a criterion."
    icon: "✓"
notes: |
  Example mapping: yellow story, blue rules, green examples, red questions. Many reds means the story isn't ready.
```

```slide
type: lab
label: Task
title: "Task 01: specify order cancellation"
goal: Turn a voice note and six agreed rules into stories, a use case and testable criteria.
tasks:
  - "Read `tasks/01-spec/README.md`: the voice note"
  - "Three stories: customer, refund, store manager"
  - "UC-1 Cancel an order, with exceptions"
  - "8+ criteria CAN-01… with 25 EGP, 30 minutes, 3 business days"
  - "npm run task tasks/01-spec"
starter: code/*/tasks/01-spec/
done:
  - "The checker passes; every BR is covered"
  - "Decided: is exactly 30 minutes free?"
notes: |
  The checker judges structure, not truth: compare with solutions/01-spec/FEATURE.md as a class. Task 02 builds from that solution.
```

## Unit Testing Fundamentals

### What a unit test is

A **unit test** checks one small piece of behaviour in isolation: a function, a class, a module, with its
collaborators replaced when they are slow or unpredictable (a database, an email server, the clock). Unit tests run
in milliseconds, so there can be hundreds of them and they can run on every save.

"Unit" means a unit of *behaviour*, not necessarily one function: `checkReturn` and the two date helpers it uses are
tested together, through `checkReturn`, because that's the behaviour the rules describe. Replace a collaborator only
when it's slow, unpredictable or not yours.

Unit tests are one layer. The **test pyramid** (Mike Cohn) has many fast unit tests at the bottom, fewer integration
tests (the API with a real database, as in Course 09) in the middle and a few end-to-end tests (a browser clicking
through checkout) at the top. The **testing trophy** (Kent C. Dodds) puts more weight on integration tests for
front ends. Both agree: most checks should be fast and precise, and the slow, broad tests should be few and
focused on the flows that matter most.

@only vitest
This session uses **Vitest**. It runs TypeScript directly through Vite's pipeline, has the same `describe`, `it`,
`expect` API as Jest, and adds `vi` for test doubles and fake timers. The configuration is `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts", "examples/**/*.test.ts", "solutions/**/*.test.ts"],
    env: { TZ: process.env.TZ ?? "Pacific/Kiritimati" }, // far from Cairo: zone bugs fail here, not in production
    coverage: { provider: "v8", include: ["src/**/*.ts"], thresholds: { statements: 90, branches: 85, functions: 90, lines: 90 } },
  },
});
```

Tests import what they use: `import { describe, expect, it, vi } from "vitest";`. Run them with `npx vitest`
(watch mode) or `npm test` (`vitest run`, once).
@end
@only jest
This session uses **Jest** 30. It runs TypeScript through Babel (`babel.config.json` with `@babel/preset-typescript`),
has `describe`, `it`, `expect`, and adds `jest` for test doubles and fake timers. The configuration is
`jest.config.js`:

```js
process.env.TZ ??= "Pacific/Kiritimati"; // far from Cairo: zone bugs fail here, not in production

export default {
  testEnvironment: "node",
  testMatch: ["<rootDir>/src/**/*.test.ts", "<rootDir>/examples/**/*.test.ts", "<rootDir>/solutions/**/*.test.ts"],
  transform: { "^.+\\.ts$": "babel-jest" },
  collectCoverageFrom: ["src/**/*.ts", "!src/**/*.test.ts"],
  coverageThreshold: { global: { statements: 90, branches: 85, functions: 90, lines: 90 } },
};
```

Tests import what they use: `import { describe, expect, it, jest } from "@jest/globals";`. Run them with
`npx jest --watch` or `npm test` (`jest`, once). Babel removes the types without checking them: `npm run typecheck`
(`tsc`) does that.
@end

### Test-driven development (TDD) vs. test-after development

**Test-driven development** (Kent Beck) writes the test before the code, in short cycles:

1. **Red**: write one small test for the next piece of behaviour, and watch it fail (a test you've never seen fail
   might not test anything).
2. **Green**: write the least code that makes it pass, even if it's naive.
3. **Refactor**: improve the code (names, duplication, structure) with every test still passing.

Start with a **test list**: the behaviours you know you need, written before any code, and add to it whenever a
question comes up. Use **triangulation** when the general rule isn't obvious: a second example forces the real
implementation where one example could be satisfied by a hard-coded answer.

Example 02 builds `deliveryEstimate` in six cycles: Cairo on a Monday morning; another Monday (forcing real date
arithmetic); Thursday (forcing business days); Aswan (3–5 days); an afternoon order (the 14:00 cutoff); and a
Friday morning, a case that only appeared on the test list halfway through.

**Test-after development** writes the code, then the tests. It works when the tests come from the requirement; the
danger is tests that come from *reading the code*. Example 02's `test-after/couponTotal.ts` forgets SAVE200's
2,000 EGP minimum, and its test-after suite checks that `couponTotal(1500, "SAVE200")` is 1,300: it passes, and it
approves the bug.

| | Test first (TDD) | Test after |
|---|---|---|
| Where the expected values come from | The requirement, before code exists | Too often, the code's own output |
| Design | Testable by construction: small functions, injected collaborators | May need refactoring to test at all |
| Feedback | Every few minutes | At the end, when changes are expensive |
| Fits best | Rules and calculations; bug fixes (write the failing test first) | Exploratory spikes, UI layout, code you'll throw away |
| Risk | Over-specifying details; slow if cycles are too big | Missing cases; tests that confirm bugs |

TDD is a tool, not a religion. For rules like the returns policy, building from the acceptance criteria test by
test is the fastest way to get them right. For a bug report, writing the failing test first proves you found the
bug and keeps it fixed.

### Unit test structure (setup, exercise, verify, teardown)

Every test has the same four phases (Gerard Meszaros, *xUnit Test Patterns*); "Arrange, Act, Assert" names the first
three:

@only vitest
```ts
describe("exportReturnsCsv", () => {
  let folder: string;
  beforeEach(async () => {                        // 1. Setup shared by every test: a fresh, empty folder
    folder = await mkdtemp(path.join(tmpdir(), "returns-"));
  });
  afterEach(async () => {                         // 4. Teardown: runs even when the test fails
    await rm(folder, { recursive: true, force: true });
  });

  it("writes one line per return, after a header", async () => {
    const rows = [{ id: "R-1", orderId: "SL-1001", total: 317 }];   // 1. Setup: this test's data
    const file = await exportReturnsCsv(folder, "2026-12-24", rows); // 2. Exercise: one action
    expect(await readFile(file, "utf8")).toBe("id,order,total\nR-1,SL-1001,317\n"); // 3. Verify
  });
});
```
@end
@only jest
```ts
describe("exportReturnsCsv", () => {
  let folder: string;
  beforeEach(async () => {                        // 1. Setup shared by every test: a fresh, empty folder
    folder = await mkdtemp(path.join(tmpdir(), "returns-"));
  });
  afterEach(async () => {                         // 4. Teardown: runs even when the test fails
    await rm(folder, { recursive: true, force: true });
  });

  it("writes one line per return, after a header", async () => {
    const rows = [{ id: "R-1", orderId: "SL-1001", total: 317 }];   // 1. Setup: this test's data
    const file = await exportReturnsCsv(folder, "2026-12-24", rows); // 2. Exercise: one action
    expect(await readFile(file, "utf8")).toBe("id,order,total\nR-1,SL-1001,317\n"); // 3. Verify
  });
});
```
(The same code runs in Vitest: the hooks and matchers have the same names.)
@end

**Hooks** share setup and teardown: `beforeEach` and `afterEach` run around every test in their `describe` (fresh
state each time); `beforeAll` and `afterAll` run once (for expensive, read-only setup such as starting a test
database). Teardown belongs in `afterEach`, not at the end of the test, because a failing assertion stops the test
before its last line. Example 03's `hooks-order.test.ts` prints the order.

**Builders** keep setup short and focused. `test/factories.ts` returns a valid order by default, and a test changes
only what it's about: `anOrder({ status: "shipped", deliveredAt: null })` says exactly why that test expects
"not-delivered". Fixed dates come from a helper too (`cairoNoon("2026-12-15")`): noon in Cairo is the same calendar
day in every time zone on Earth, so the test reads the same everywhere.

**Test doubles** replace collaborators. `requestReturn` gets its order store, return store, mailer and clock
passed in (dependency injection), so each can be replaced:

| Double | What it does | In `doubles.test.ts` |
|---|---|---|
| Dummy | Fills a parameter that's never used | The stores for an order that isn't found |
| Stub | Returns fixed answers | A clock that always says 10 December |
| Spy | Records how it was called; the test checks afterwards | The mailer: called once, with this subject |
| Mock | Is programmed with behaviour or expectations | A mailer that fails once ("SMTP down") |
| Fake | A working, simpler implementation | An in-memory order store instead of MongoDB |

@only vitest
In Vitest, `vi.fn()` creates a spy that can also be a stub or a mock (`mockResolvedValue`,
`mockRejectedValueOnce`); `vi.spyOn(object, "method")` watches a real method; `vi.mock(path)` replaces a whole module.
Prefer passing collaborators in: it needs no module magic and keeps the dependency visible in the function's
signature. Use `vi.mock` for modules you can't inject, and never for the logic under test.
@end
@only jest
In Jest, `jest.fn()` creates a spy that can also be a stub or a mock (`mockResolvedValue`,
`mockRejectedValueOnce`); `jest.spyOn(object, "method")` watches a real method; `jest.mock(path)` replaces a whole
module (Babel moves the call above the imports). Prefer passing collaborators in: it needs no module magic and keeps
the dependency visible in the function's signature. Use `jest.mock` for modules you can't inject, and never for the
logic under test.
@end

**Time.** Code that reads the clock gives a different answer every day. Either pass the time in (the returns rules
take `now` as a parameter, NFR-3) or take control of the clock with **fake timers**:

@only vitest
```ts
beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("checks expiry against a clock the test sets", () => {
  vi.setSystemTime(new Date("2026-12-31T21:59:59Z"));     // 23:59:59 in Cairo
  expect(couponValid("2026-12-31T22:00:00Z")).toBe(true);
});

it("retries after 1 s and 2 s without waiting", async () => {
  const result = retry(fn);
  await vi.advanceTimersByTimeAsync(3000);                // 3 seconds pass instantly
  await expect(result).resolves.toBe("ok");
});
```
@end
@only jest
```ts
beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it("checks expiry against a clock the test sets", () => {
  jest.setSystemTime(new Date("2026-12-31T21:59:59Z"));   // 23:59:59 in Cairo
  expect(couponValid("2026-12-31T22:00:00Z")).toBe(true);
});

it("retries after 1 s and 2 s without waiting", async () => {
  const result = retry(fn);
  await jest.advanceTimersByTimeAsync(3000);              // 3 seconds pass instantly
  await expect(result).resolves.toBe("ok");
});
```
@end

**Tables.** `it.each` runs one test for many rows, each reported separately: the return window day by day, the
delivery refund for each mix of reasons. The rows can come straight from an acceptance criterion's examples.

### Best practices for writing effective unit tests

Good tests are **FIRST**: **F**ast (milliseconds; pure code, no network), **I**ndependent (any order, any subset),
**R**epeatable (same result on any day, computer and time zone), **S**elf-validating (pass or fail, no reading
logs), **T**imely (written with the code). Example 04 shows seven ways to break those rules, all of which pass on
most days on the author's computer:

| Mistake | Why it hurts | Instead |
|---|---|---|
| Shared, mutable test data | One test's change breaks another; order matters | A fresh object per test, from a builder |
| `new Date()` in data and expectations | Different on every run | Fixed dates; time passed in or faked |
| Names like "test 1", "works" | A failure doesn't say what broke | The requirement as a sentence, with its ID |
| Expected values computed like the code | Repeats the code's mistakes | A literal worked out by hand |
| No assertion | Can't fail; still counts as covered | Exact expected values |
| Spying on the function under test | Breaks on refactoring, finds no bugs | Check results, not calls |
| Many weak checks, unread snapshots | `toBeTruthy` accepts any wrong total | One behaviour, `toEqual` on every field |

More habits that pay off:

- **One behaviour per test.** Several assertions are fine if they describe one result; if a test has "and" in its
  name twice, it's two tests.
- **No logic in tests.** No loops or `if`s choosing what to expect: a test with logic needs its own tests. Use
  `it.each` for many cases.
- **Test through the public interface.** Private helpers are tested by the behaviour that uses them, so they can be
  refactored freely.
- **Choose examples that tell right from wrong.** A refund approved on Thursday 24 December is due on Monday
  4 January whether the weekend is Friday–Saturday or Saturday–Sunday; Wednesday 23 December gives different answers
  for the two rules. Task 03's model solution needed exactly this change to catch a planted bug.
- **Run in an unfriendly environment.** This project's tests run in Kiritimati's time zone (UTC+14) by default, and
  Task 03's checker runs them in three zones, at two moments, in shuffled order.
- **Write the test for every bug you fix**, failing first. Example 04's good test "refunds nothing for an empty
  request" found a real bug while this session was written: `[].every(…)` is `true`, so an empty request refunded the
  delivery fee.

**Coverage** measures which lines and branches ran during the tests. It's good at finding code with **no** tests,
and useless at proving the tests check anything: a test with no assertion covers everything it calls. Set a floor
in CI (90% here) so coverage doesn't silently drop, and don't chase 100%.

**Mutation testing** measures the tests themselves: it makes small changes to the code (a `<` becomes `<=`, a `14`
becomes `15`, `every` becomes `some`) and runs the tests against each **mutant**. If no test fails, the mutant
*survived*, and there's a bug your tests would miss. Stryker does this for JavaScript and TypeScript with both Jest
and Vitest. Tasks 02 and 03 are graded this way with hand-made mutants.

::: deprecated `done` callbacks and real waiting in tests → `async`/`await` and fake timers
#### What it is
Asynchronous tests written with a `done` callback (`it("…", (done) => { fetchIt().then(() => { …; done(); }); })`),
and tests that wait with real `setTimeout`s ("wait 2 seconds for the retry").

#### Why it's deprecated
A forgotten `done()` makes the test time out; an assertion that throws inside a callback can be reported against the
wrong test or swallowed. Real waits make suites slow and flaky on busy CI machines.

#### What replaced it
`async` test functions with `await` and `expect(promise).resolves/.rejects`; fake timers with
`advanceTimersByTimeAsync` to make minutes pass instantly.

#### When you'll still see it
Old Mocha and Jasmine suites, and callback-style Node.js APIs. Wrap callbacks in a promise (`util.promisify`) and
`await` them.
:::

::: deprecated Assembling Mocha, Chai, Sinon and nyc by hand → an all-in-one runner
#### What it is
The classic Node.js stack: Mocha to run tests, Chai for assertions, Sinon for spies and fake timers, nyc (Istanbul)
for coverage, and Babel or ts-node to compile, each configured separately.

#### Why it's deprecated
Five tools, five configurations and five sets of version conflicts for what one tool now does. nyc's
instrumentation also slows tests down.

#### What replaced it
Jest and Vitest include the runner, `expect`, spies and mocks, fake timers, snapshots, watch mode and coverage (V8's
built-in coverage, no instrumentation). Node.js also has a built-in runner (`node --test`) for small libraries.

#### When you'll still see it
Many established Node.js libraries and older back ends; Mocha is still maintained. Moving a Mocha + Chai suite to
Vitest or Jest is mostly renaming: `expect(x).to.equal(y)` becomes `expect(x).toBe(y)`.
:::

::: task Task 02: build order cancellation test-first
`tasks/02-tdd/` has the types (`types.ts`), a stub `cancelOrder` that throws, and `cancellation.test.ts` with an
`it.todo` for each criterion CAN-01 to CAN-10 (the solution of Task 01). Turn one todo into a failing test, make it
pass with the least code, tidy, and repeat. `npm run task tasks/02-tdd` checks that your tests pass and name every
criterion, runs an acceptance check on your code, and runs your tests against nine mutants of a correct solution
(shipped orders cancellable, no fee when packed, 30 minutes charged, a fee for cash orders, the fee not deducted,
calendar days, the coupon kept, one unit restocked per line, the wrong refusal reason): each must make one of your
tests fail.
:::

::: solution
```ts
export function cancelOrder(order: Order, now: Date): CancelResult {
  if (order.status === "cancelled") return { ok: false, reason: "already-cancelled" };
  if (order.status === "shipped" || order.status === "delivered") return { ok: false, reason: "too-late" }; // BR-1

  const minutes = (now.getTime() - Date.parse(order.placedAt)) / 60_000;
  const charged = order.payment === "card" && order.status === "packed" && minutes > FREE_MINUTES; // BR-2–4
  const fee = charged ? HANDLING_FEE : 0;
  const card = order.payment === "card";
  return {
    ok: true,
    fee,
    refund: card ? order.total - fee : 0,
    refundBy: card ? addBusinessDays(cairoDate(now), REFUND_BUSINESS_DAYS) : null,
    releaseCoupon: order.coupon, // BR-5
    restock: order.lines.map(({ id, qty }) => ({ id, qty })), // BR-6
  };
}
```

The tests that catch the mutants students most often let through: `it.each([[5, 0], [30, 0], [31, 25]])` for the
30-minute boundary, a packed **cash** order (fee 0, refund 0, no date) and a refund date across a weekend (Thursday
24 December → Tuesday 29 December). Full tests in `solutions/02-tdd/cancellation.test.ts`.
:::

::: task Task 03: fix the tests
`tasks/03-fix-tests/returns.test.ts` passes on its author's computer. Make it trustworthy without changing
`src/returns/`. `npm run task tasks/03-fix-tests` runs it in three time zones (Cairo, Kiritimati, Los Angeles) at two
pretend moments (00:30 on 2 December in Cairo, and a July afternoon in summer time) in two shuffled orders (twelve
runs), then against seven mutants of the returns code (a 15-day window, the UTC day, rounding down, the hygiene rule
ignoring "opened", delivery refunded for any fault, a Saturday–Sunday weekend, already-returned items ignored).
:::

::: solution
The starter fails 9 of the 12 runs and lets most mutants through. What changes:

- `new Date()` and `Date.now()` in the data and the expectations → fixed dates (`cairoNoon("2026-12-15")`).
- One shared `order` that a test sets to "shipped" → `anOrder()` in each test.
- The deadline computed with `setDate` in the computer's time zone → the literal `"2026-12-16"` for a delivery at
  00:30 Cairo time.
- `vi.mock`/`jest.mock` of `dates.ts`, which hid the business-day rule → removed; the refund date is checked for
  Wednesday 23 December (→ 3 January), a date where a Saturday–Sunday weekend gives a different answer.
- `toBeDefined()` and `toBeGreaterThan(0)` → exact values (discount 33, total 317; delivery 85 vs 0).
- Missing boundaries → day 14 accepted, day 15 refused; 2 bought and 1 returned allows exactly 1.
- Names like "works" and "refund" → sentences.

`solutions/03-fix-tests/returns.test.ts` passes all twelve runs and catches all seven mutants.
:::

::: ar
اختبار الوحدة يتحقق من سلوك صغير بمعزل عن غيره، ونستبدل المتعاونين البطيئين أو غير المتوقعين مثل قاعدة البيانات والبريد والساعة. هرم الاختبارات يضع اختبارات الوحدة السريعة في القاعدة وعدداً أقل من اختبارات التكامل واختبارات الواجهة الكاملة في الأعلى. في التطوير الموجَّه بالاختبار (TDD) نكتب اختباراً يفشل أولاً (أحمر)، ثم أقل كود يجعله ينجح (أخضر)، ثم نحسّن الكود والاختبارات ما زالت ناجحة، أما كتابة الاختبارات بعد الكود فخطرها أن تُشتق القيم المتوقعة من الكود نفسه فتؤكد أخطاءه. لكل اختبار أربع مراحل: الإعداد (setup) والتنفيذ (exercise) والتحقق (verify) والتنظيف (teardown)، مع الخطافات beforeEach و afterEach، ودوال بناء البيانات، وبدائل الاختبار (test doubles): dummy و stub و spy و mock و fake، والتحكم في الوقت بالمؤقتات الوهمية (fake timers). والاختبار الجيد سريع ومستقل وقابل للتكرار ويحكم على نفسه ويُكتب في وقته (FIRST)، بقيم متوقعة حرفية وأسماء واضحة. التغطية (coverage) تكشف الكود الذي لم يُختبر، أما اختبار الطفرات (mutation testing) فيكشف الاختبارات التي لا تتحقق من شيء.
:::

```slide
type: section
title: Unit Testing Fundamentals
subtitle: Test first or after, the four phases, test doubles and time, and tests that catch real bugs
```

```slide
type: diagram
title: Where unit tests fit
steps:
  - caption: "Many fast unit tests, fewer integration tests, a few end-to-end tests for the flows that matter most."
    nodes:
      - { id: e2e, label: "End-to-end: a browser through checkout", x: 3.6, y: 0.2, w: 4.6, h: 0.8, style: mist }
      - { id: int, label: "Integration: the API with a real database", x: 2.4, y: 1.2, w: 7.0, h: 0.8, style: teal }
      - { id: unit, label: "Unit: rules and calculations, in milliseconds", x: 1.0, y: 2.2, w: 9.8, h: 0.8, style: accent }
notes: |
  ShopLite has all three: lib tests (unit), API tests with mongodb-memory-server (integration), and the Chrome flows from Courses 08 and 09.
```

@only vitest
```slide
type: code
title: "The runner: Vitest"
lang: ts
file: code/vitest/vitest.config.ts
steps:
  - caption: "**Node.js tests**, a time zone far from Cairo, and the coverage floor CI enforces."
    code: |
      export default defineConfig({
        test: {
          environment: "node",
          env: { TZ: process.env.TZ ?? "Pacific/Kiritimati" },
          coverage: { provider: "v8", thresholds: { lines: 90, branches: 85 } },
        },
      });
  - caption: "**Explicit imports**: `vi` for doubles and time."
    code: |
      import { describe, expect, it, vi } from "vitest";
      // npx vitest           watch mode
      // npm test             once (vitest run)
      // npm run coverage     with the thresholds
notes: |
  Vitest runs TypeScript itself (Vite's pipeline); tsc still checks the types in CI.
```
@end
@only jest
```slide
type: code
title: "The runner: Jest"
lang: js
file: code/jest/jest.config.js
steps:
  - caption: "**Node.js tests** through Babel, a time zone far from Cairo, and the coverage floor CI enforces."
    code: |
      process.env.TZ ??= "Pacific/Kiritimati";
      export default {
        testEnvironment: "node",
        transform: { "^.+\\.ts$": "babel-jest" },
        coverageThreshold: { global: { lines: 90, branches: 85 } },
      };
  - caption: "**Explicit imports**: `jest` for doubles and time."
    code: |
      import { describe, expect, it, jest } from "@jest/globals";
      // npx jest --watch     watch mode
      // npm test             once
      // npm run coverage     with the thresholds
notes: |
  Babel strips types without checking them: tsc checks them in CI (npm run typecheck).
```
@end

```slide
type: diagram
title: "Red, green, refactor"
steps:
  - caption: "One small failing test, the least code to pass it, then tidy with the tests green."
    nodes:
      - { id: red, label: "Red: a failing test", x: 0.8, y: 2.2, w: 3.4, h: 0.9, style: accent }
      - { id: green, label: "Green: least code", x: 4.2, y: 0.3, w: 3.4, h: 0.9, style: teal }
      - { id: ref, label: "Refactor: tidy", x: 7.6, y: 2.2, w: 3.4, h: 0.9, style: mist }
    edges:
      - [red, green]
      - [green, ref]
      - [ref, red]
notes: |
  Run the watch mode on examples/02-tdd and read deliveryEstimate.test.ts top to bottom: each comment says what failed and what fixed it.
```

```slide
type: compare
title: "Test first or test after?"
left:
  label: "TDD"
  color: teal
  title: "Expected values from the requirement"
  items:
    - "Testable design by construction"
    - "Feedback every few minutes"
    - "Best for rules, calculations, bug fixes"
right:
  label: "Test after"
  color: accent
  title: "Risk: expected values from the code"
  items:
    - "couponTotal(1500, \"SAVE200\") → 1300: passes, approves the bug"
    - "Missing cases nobody thought of"
    - "Fine for spikes and UI layout"
notes: |
  examples/02-tdd/test-after: three passing tests, one of which checks the bug. The spec says SAVE200 needs 2,000 EGP.
```

@only vitest
```slide
type: code
title: "Four phases"
lang: ts
file: code/vitest/examples/03-test-structure/four-phases.test.ts
steps:
  - caption: "**Setup and teardown** shared by every test: a fresh folder, always deleted."
    code: |
      let folder: string;
      beforeEach(async () => { folder = await mkdtemp(path.join(tmpdir(), "returns-")); });
      afterEach(async () => { await rm(folder, { recursive: true, force: true }); });
  - caption: "**Exercise** one action, **verify** its observable result."
    code: |
      it("writes one line per return, after a header", async () => {
        const rows = [{ id: "R-1", orderId: "SL-1001", total: 317 }];
        const file = await exportReturnsCsv(folder, "2026-12-24", rows);
        expect(await readFile(file, "utf8")).toBe("id,order,total\nR-1,SL-1001,317\n");
      });
notes: |
  Why is rm in afterEach and not at the end of the test? A failing expect stops the test before its last line.
```
@end
@only jest
```slide
type: code
title: "Four phases"
lang: ts
file: code/jest/examples/03-test-structure/four-phases.test.ts
steps:
  - caption: "**Setup and teardown** shared by every test: a fresh folder, always deleted."
    code: |
      let folder: string;
      beforeEach(async () => { folder = await mkdtemp(path.join(tmpdir(), "returns-")); });
      afterEach(async () => { await rm(folder, { recursive: true, force: true }); });
  - caption: "**Exercise** one action, **verify** its observable result."
    code: |
      it("writes one line per return, after a header", async () => {
        const rows = [{ id: "R-1", orderId: "SL-1001", total: 317 }];
        const file = await exportReturnsCsv(folder, "2026-12-24", rows);
        expect(await readFile(file, "utf8")).toBe("id,order,total\nR-1,SL-1001,317\n");
      });
notes: |
  Why is rm in afterEach and not at the end of the test? A failing expect stops the test before its last line.
```
@end

```slide
type: code
title: "Builders: show only what matters"
lang: ts
file: test/factories.ts
steps:
  - caption: "**A valid order by default**; a test changes only what it's about."
    code: |
      export function anOrder(change: Partial<Order> = {}): Order {
        return { id: "SL-1001", status: "delivered", deliveredAt: "2026-12-01T10:00:00Z",
                 lines: [mouse(), keyboard()], discount: 0, deliveryFee: 85, payment: "card", ...change };
      }
  - caption: "**The test reads like the criterion.**"
    code: |
      const order = anOrder({ status: "shipped", deliveredAt: null });
      expect(checkReturn(order, { lines: [aReturn()] }, cairoNoon("2026-12-05")))
        .toEqual({ ok: false, problems: [{ code: "not-delivered" }] });
notes: |
  cairoNoon(date) is noon in Cairo: the same calendar day in every time zone, so the test means the same everywhere.
```

```slide
type: cards
title: "Test doubles"
cards:
  - title: "Dummy"
    text: "Fills a parameter that's never used."
    icon: "○"
  - title: "Stub"
    text: "Fixed answers: a clock that says 10 December."
    icon: "▭"
  - title: "Spy"
    text: "Records calls: the mailer was called once, with this subject."
    icon: "◉"
    color: teal
  - title: "Mock"
    text: "Programmed behaviour: fails once with SMTP down."
    icon: "◈"
  - title: "Fake"
    text: "Works, simpler: orders in memory, not MongoDB."
    icon: "◇"
notes: |
  examples/03-test-structure/doubles.test.ts has one test per kind, all against requestReturn's injected collaborators.
```

@only vitest
```slide
type: code
title: "Owning the clock"
lang: ts
file: code/vitest/examples/03-test-structure/time.test.ts
steps:
  - caption: "**Set the time**: one second before and at the coupon's expiry."
    code: |
      beforeEach(() => vi.useFakeTimers());
      afterEach(() => vi.useRealTimers());

      vi.setSystemTime(new Date("2026-12-31T21:59:59Z"));
      expect(couponValid("2026-12-31T22:00:00Z")).toBe(true);
  - caption: "**Move time on**: a retry's 1 s and 2 s waits pass instantly."
    code: |
      const result = retry(fn);
      await vi.advanceTimersByTimeAsync(1000);
      expect(fn).toHaveBeenCalledTimes(2);
      await vi.advanceTimersByTimeAsync(2000);
      await expect(result).resolves.toBe("ok");
notes: |
  Better still, pass the time in: the returns rules take now as a parameter (NFR-3), so they need no fake timers at all.
```
@end
@only jest
```slide
type: code
title: "Owning the clock"
lang: ts
file: code/jest/examples/03-test-structure/time.test.ts
steps:
  - caption: "**Set the time**: one second before and at the coupon's expiry."
    code: |
      beforeEach(() => jest.useFakeTimers());
      afterEach(() => jest.useRealTimers());

      jest.setSystemTime(new Date("2026-12-31T21:59:59Z"));
      expect(couponValid("2026-12-31T22:00:00Z")).toBe(true);
  - caption: "**Move time on**: a retry's 1 s and 2 s waits pass instantly."
    code: |
      const result = retry(fn);
      await jest.advanceTimersByTimeAsync(1000);
      expect(fn).toHaveBeenCalledTimes(2);
      await jest.advanceTimersByTimeAsync(2000);
      await expect(result).resolves.toBe("ok");
notes: |
  Better still, pass the time in: the returns rules take now as a parameter (NFR-3), so they need no fake timers at all.
```
@end

```slide
type: compare
title: "Example 04: bad and good"
left:
  label: "bad.test.ts"
  color: accent
  title: "Passes on the author's computer"
  items:
    - "Shared order; new Date(); \"test 1\""
    - "Expected value computed like the code"
    - "No assertion; spy on the function itself; toBeTruthy"
right:
  label: "good.test.ts"
  color: teal
  title: "Passes everywhere, fails on bugs"
  items:
    - "anOrder() per test; fixed dates; sentences"
    - "Literal values worked out by hand"
    - "toEqual on every field; results, not calls"
notes: |
  SHOW_BAD=1 to run the bad file. The good file found a real bug: an empty request refunded the delivery fee ([].every is true).
```

```slide
type: compare
title: "Coverage or mutation?"
left:
  label: "Coverage"
  color: mist
  title: "Which lines ran"
  items:
    - "Finds code with no tests"
    - "A test with no assertion covers everything"
    - "Use as a floor in CI (90% here)"
right:
  label: "Mutation testing"
  color: teal
  title: "Would a bug be caught?"
  items:
    - "Plants small bugs: 14 → 15, every → some"
    - "A surviving mutant is a missing test"
    - "Stryker; tasks 02 and 03 work this way"
notes: |
  Show npm run task solutions/03-fix-tests: twelve runs across zones, moments and orders, then seven mutants caught.
```

```slide
type: lab
label: Task
title: "Task 02: cancellation, test-first"
goal: Build cancelOrder from criteria CAN-01 to CAN-10, one red-green-refactor cycle at a time.
tasks:
  - "Open `tasks/02-tdd/cancellation.test.ts`: ten it.todo"
  - "Red: one todo becomes a failing test"
  - "Green: the least code in cancellation.ts"
  - "Refactor; then the next criterion"
  - "npm run task tasks/02-tdd"
starter: code/*/tasks/02-tdd/
done:
  - "Every CAN-xx has a passing test"
  - "The acceptance check passes; 9 of 9 mutants caught"
notes: |
  Common survivors: exactly 30 minutes, a packed cash order, a refund date across the weekend. Solution in solutions/02-tdd/.
```

```slide
type: lab
label: Task
title: "Task 03: fix the tests"
goal: Make a suite that passes on one computer pass everywhere, and fail on bugs.
tasks:
  - "npm run task tasks/03-fix-tests: 9 of 12 runs fail"
  - "Fixed dates and builders; no shared order"
  - "Literal expected values; remove the module mock"
  - "Exact assertions and boundaries; sentence names"
starter: code/*/tasks/03-fix-tests/
done:
  - "12 of 12 runs pass (3 zones × 2 moments × 2 orders)"
  - "7 of 7 mutants caught"
notes: |
  The weekend mutant survives a Thursday example: Wednesday 23 December tells a Fri–Sat weekend from a Sat–Sun one.
```

## Integration of Testing and Documentation

### Acceptance criteria as tests

Documentation and tests drift apart when nothing connects them: a rule changes in the spec but not the code, or a
test is deleted and nobody notices that a requirement lost its only check. The connection used here is simple:
**every test that checks an acceptance criterion carries its ID in its name.**

```ts
it("[RET-02] refuses a return on the 15th day, saying which day was the last", () => { … });
```

`npm run trace` runs the tests, reads the spec, and matches each criterion to the tests that name it. It fails if a
criterion has no test, or if one of its tests fails, and writes `reports/traceability.md`, a **traceability
matrix**:

| Criterion | Story / rules | Tests | Status |
|---|---|---|---|
| RET-01 A return within 14 days is accepted | US-1, BR-1 | 1 | ✓ |
| RET-04 Only delivered orders can be returned | US-1, BR-2 | 4 | ✓ |
| RET-12 The refund date skips the weekend | US-2, BR-7 | 2 | ✓ |

This turns the spec into **living documentation**: it can't claim a rule that no test checks, because the build
fails. The test report doubles as documentation too: test names written as sentences ("refuses a return on the
15th day, saying which day was the last") read as the rules they check.

Teams that want the business to read and even write the tests go further with **behaviour-driven development
tools** such as Cucumber: the Given/When/Then text itself is executed, each line bound to a step definition in
code. It's worth it when non-developers really edit the scenarios; otherwise IDs in ordinary test names give the
same traceability with less machinery.

The documentation itself gets checked too: `npm run docs:check` fails when a story loses its "so that", a rule has no
criterion, or a criterion's result says "works correctly". A spec is code-reviewed like code.

### Continuous integration and continuous testing (CI/CD)

**Continuous integration** means everyone merges small changes into the main branch often, and every change is
built and checked automatically on a clean machine before it's merged. **Continuous testing** is the testing part
of that: the tests run on every change (on your computer in watch mode, and in the pipeline on every push and pull
request), not in a "testing phase" before a release. **Continuous delivery** adds the steps after the checks: build
the artefact (Course 11's Docker images), deploy it to a test environment, then to production, each step only if the
previous one passed.

This session's pipeline (`npm run ci`, and `examples/05-ci/.github/workflows/tests.yml` on GitHub):

| Step | Fails when |
|---|---|
| Lint (oxlint) | Code with likely bugs |
| Types (`tsc`) | Type errors |
| Spec (`docs:check`) | The spec is incomplete or vague |
| Tests + coverage | A test fails, or coverage is below the floor |
| Trace | A criterion has no passing test |

Good pipelines are **fast** (minutes; the slow checks in a later, parallel job), **ordered to fail fast** (cheap
checks first), **reproducible** (`npm ci` from the lock file, pinned Node.js versions in a matrix), and
**trusted** (a flaky test is fixed or removed the day it's found; a red build is everyone's first priority). Keep the
reports as artifacts so a failure can be investigated without re-running. On GitHub, **branch protection** requires
the check to pass before a pull request can be merged, so `main` stays green.

**ShopLite milestone 9, part 1** applies all of it to the real project:

- `docs/requirements/checkout.md`: the cart and checkout written down from the code and earlier decisions, with
  8 rules, 5 stories, use case UC-1 "Place an order" and criteria CHK-01 to CHK-15. Writing it raised three open
  questions the code had answered without anyone deciding (can WELCOME10 be used more than once? does the 5,000 EGP
  cash limit include delivery?).
- `src/lib/checkout.acceptance.test.ts` and tagged existing tests; a new API test proving that an order whose second
  line has sold out takes nothing from the first.
- `npm run trace` runs the shop's and the API's tests together; coverage thresholds for both.
- `.github/workflows/ci.yml`: the shop, the API, the trace and the Docker build on every push and pull request.

::: deprecated A testing phase at the end → continuous testing
#### What it is
Development for weeks or months, then a "testing phase" where testers check the whole release by hand against the
requirements document, then a bug-fixing phase.

#### Why it's deprecated
Bugs are found long after they were written, by someone else, when fixing them is most expensive; the release date
slips by the length of the bug list.

#### What replaced it
Automated checks on every change; testers work alongside developers from the first story, writing acceptance
criteria and exploring the new feature as soon as it exists.

#### When you'll still see it
Regulated releases with formal acceptance testing, and teams with no automated tests. Exploratory and usability
testing by people remain essential; repeating the same checks by hand does not.
:::

::: deprecated CI configured by clicking in a server's settings → pipelines as code
#### What it is
Build jobs created and edited in a CI server's web interface (classic Jenkins "freestyle" jobs), stored on that
server rather than in the repository.

#### Why it's deprecated
Changes aren't reviewed or versioned, a pull request can't change its own pipeline, and losing the server loses the
build configuration.

#### What replaced it
The pipeline as a file in the repository: `.github/workflows/*.yml` (GitHub Actions), `.gitlab-ci.yml` (GitLab CI),
a `Jenkinsfile`, reviewed and changed in pull requests like the code.

#### When you'll still see it
Long-running internal Jenkins servers. Most have moved to `Jenkinsfile`s or a hosted CI.
:::

::: ar
تنفصل الوثائق عن الاختبارات إذا لم يربطهما شيء: تتغير قاعدة في المواصفة دون الكود، أو يُحذف اختبار دون أن يلاحظ أحد أن متطلباً فقد التحقق الوحيد منه. والربط هنا بسيط: كل اختبار يتحقق من معيار قبول يحمل رقمه في اسمه، والأمر npm run trace يشغّل الاختبارات ويطابق كل معيار مع اختباراته ويفشل إذا لم يكن لمعيار اختبار ناجح، ويكتب مصفوفة التتبع (traceability matrix)، فتصبح المواصفة وثيقة حية. التكامل المستمر (CI) يعني دمج تغييرات صغيرة كثيراً مع فحص كل تغيير تلقائياً على جهاز نظيف، والاختبار المستمر يعني تشغيل الاختبارات مع كل تغيير لا في مرحلة اختبار قبل الإصدار، والتسليم المستمر يضيف البناء والنشر بعد نجاح الفحوص. يمر المسار بالتدقيق والأنواع وفحص المواصفة والاختبارات مع التغطية ثم التتبع، وتمنع حماية الفرع (branch protection) دمج أي طلب لم ينجح فحصه. وفي المرحلة التاسعة نطبق ذلك كله على ShopLite.
:::

```slide
type: section
title: Integration of Testing and Documentation
subtitle: Criteria traced to tests, living documentation, and continuous integration on every change
```

```slide
type: diagram
title: From criterion to report
steps:
  - caption: "The criterion's ID goes in the test's name; the trace matches them after every run."
    nodes:
      - { id: ac, label: "RET-02 in FEATURE.md", x: 0.2, y: 1.2, w: 3.2, h: 0.9, style: mist }
      - { id: t, label: "it(\"[RET-02] refuses…\")", x: 4.2, y: 1.2, w: 3.4, h: 0.9, style: accent }
      - { id: tr, label: "npm run trace", x: 8.4, y: 0.3, w: 3.2, h: 0.9, style: teal }
      - { id: rep, label: "traceability.md", x: 8.4, y: 2.1, w: 3.2, h: 0.9, style: mist }
    edges:
      - [ac, t]
      - [t, tr]
      - [tr, rep]
notes: |
  Rename a [RET-12] test without its ID and run npm run trace: every test passes, but the trace fails. That's the point.
```

```slide
type: cards
title: "Living documentation"
cards:
  - title: "Every criterion tested"
    text: "The build fails if one loses its test."
    icon: "✓"
    color: teal
  - title: "The spec checked"
    text: "docs:check: stories, use case, no vague results."
    icon: "✎"
  - title: "Names as sentences"
    text: "The test report reads like the rules."
    icon: "≡"
  - title: "BDD tools"
    text: "Cucumber runs the Given/When/Then text, when the business edits it."
    icon: "◎"
notes: |
  Open reports/traceability.md after npm run trace: criterion, story and rules, number of tests, status, files.
```

```slide
type: diagram
title: The pipeline
steps:
  - caption: "Cheap checks first; any red step stops the merge."
    nodes:
      - { id: l, label: "Lint", x: 0.2, y: 1.2, w: 1.9, h: 0.9, style: mist }
      - { id: ty, label: "Types", x: 2.5, y: 1.2, w: 1.9, h: 0.9, style: mist }
      - { id: sp, label: "Spec", x: 4.8, y: 1.2, w: 1.9, h: 0.9, style: accent }
      - { id: te, label: "Tests + coverage", x: 7.1, y: 1.2, w: 2.3, h: 0.9, style: accent }
      - { id: tr, label: "Trace", x: 9.8, y: 1.2, w: 1.9, h: 0.9, style: teal }
    edges:
      - [l, ty]
      - [ty, sp]
      - [sp, te]
      - [te, tr]
notes: |
  examples/05-ci/README.md has a red-then-green exercise: change the 14-day window to 15 and watch which criteria turn red.
```

```slide
type: code
title: "CI on GitHub Actions"
lang: yaml
file: examples/05-ci/.github/workflows/tests.yml
steps:
  - caption: "**When**: every push to main and every pull request, on three Node.js versions."
    code: |
      on:
        push: { branches: [main] }
        pull_request:
      jobs:
        test:
          runs-on: ubuntu-latest
          strategy: { matrix: { node: [22, 24, 26] } }
  - caption: "**What**: the same steps as npm run ci, then keep the reports."
    code: |
          steps:
            - uses: actions/checkout@v6
            - uses: actions/setup-node@v6
              with: { node-version: "${{ matrix.node }}", cache: npm }
            - run: npm ci
            - run: npm run lint && npm run typecheck && npm run docs:check
            - run: npm run coverage && npm run trace
            - uses: actions/upload-artifact@v6
notes: |
  Then branch protection: require the Tests check before merging into main. A red pull request can't be merged.
```

```slide
type: diagram
title: "ShopLite milestone 9, part 1"
steps:
  - caption: "The checkout written down, every criterion traced to a test, and CI on every change."
    nodes:
      - { id: spec, label: "checkout.md: CHK-01 to CHK-15", x: 0.2, y: 0.4, w: 3.8, h: 0.9, style: accent }
      - { id: shop, label: "Shop tests (Vitest + Jest)", x: 4.6, y: 0.1, w: 3.4, h: 0.8, style: mist }
      - { id: api, label: "API tests (MongoDB)", x: 4.6, y: 1.2, w: 3.4, h: 0.8, style: mist }
      - { id: tr, label: "trace: 15/15", x: 8.6, y: 0.4, w: 3.0, h: 0.9, style: teal }
      - { id: ci, label: "ci.yml: shop, API, trace, Docker", x: 3.0, y: 2.5, w: 5.8, h: 0.8, style: teal }
    edges:
      - [spec, shop]
      - [spec, api]
      - [shop, tr]
      - [api, tr]
notes: |
  Writing the spec found three open questions (WELCOME10 reuse, FREESHIP with another coupon, the cash limit and delivery) and one missing test (CHK-14).
```

```slide
type: lab
label: Homework
title: "Homework: document and test your checkout"
goal: Your ShopLite's checkout specified, every criterion traced to a test, and CI on every pull request.
tasks:
  - "docs/requirements/checkout.md: 4+ stories, UC-1, 12+ criteria CHK-xx"
  - "Test names with IDs; the missing tests written"
  - "docs:check and trace scripts; npm run trace passes"
  - "ci.yml, branch protection, one red pull request"
starter: code/*/homework/
done:
  - "A green run, a red screenshot, the open questions"
notes: |
  The reference is shoplite/ milestone 9 part 1. Ask students which open question surprised them: it shows what the code had decided silently.
```

## Homework

**Document and test your ShopLite's checkout** (`code/*/homework/`). (1) Copy the feature template to
`docs/requirements/checkout.md` and specify the checkout your ShopLite already has: the cart, the three coupons, the
delivery fees and free-delivery threshold, the cash-on-delivery limit and placing the order, as the rules are in your
code today. At least four user stories, use case UC-1 "Place an order" with its exceptions, and at least twelve
criteria CHK-01, CHK-02… with real values, checked with `check-docs.mjs`; list the questions you couldn't answer from
the code. (2) Put the criterion IDs in the names of the tests that check them, write the missing tests, copy
`trace.mjs` and make `npm run trace` pass. (3) Add `.github/workflows/ci.yml` running lint, types, the spec check,
both test suites with coverage thresholds and the trace on every push and pull request; turn on branch protection;
open one pull request that breaks a rule on purpose, screenshot the red check, and close it. Hand in the repository,
a green run, the red screenshot, and the open question that surprised you most. The reference is the course's
`shoplite/` (milestone 9, part 1).

::: mistakes
- Stories without a user or a reason ("The system should…"), or tasks written as stories ("As a developer…").
- Rules with "reasonable", "some", "fast" or "etc." instead of numbers and lists.
- Use cases with only the happy path; exceptions are where the decisions are.
- Acceptance criteria that describe the implementation, or say "works correctly".
- No examples on the boundaries: day 14 and 15, 30 and 31 minutes, 999 and 1,000 EGP.
- Specs in chat threads, or a document nobody updates when the code changes.
- Writing the code first and deriving the expected values from its output.
- Tests that share and change data, depend on today's date, or on the computer's time zone.
- Teardown at the end of the test instead of in `afterEach`.
- Mocking the module that contains the logic under test.
- Tests without assertions, `toBeTruthy` for numbers, snapshots nobody reads.
- Chasing 100% coverage instead of asking whether a bug would be caught.
- A flaky test re-run until green instead of fixed; a red pipeline left red.
:::

::: discussion
1. Who should write acceptance criteria: the product owner, the developers or the testers? What goes wrong when only one of them does?
2. The shop owner says "within half an hour". Is 30:00 inside or outside? Who decides, and where is the decision recorded?
3. When is a use case worth writing, and when is a story with criteria enough?
4. Would you use TDD for a sorting algorithm? A page layout? A bug fix? Why?
5. Your suite has 95% coverage and a bug reached production. What does that tell you, and what would you change?
6. A test fails once every few days on CI. What are the likely causes, and what's the first thing you do?
7. Should the traceability check run on every pull request, or only before a release? What does each choice cost?
:::

::: quiz
1. What's the difference between a functional and a non-functional requirement? Give one of each for returns.
2. Name the three parts of a user story and what each one is for.
3. What does INVEST stand for?
4. Give two good ways and one bad way to split a story that's too big.
5. Name the parts of a use case.
6. What is an alternative flow, and how is it different from an exception?
7. Write a Given/When/Then criterion for "returns are accepted for 14 days" with real values.
8. Why should acceptance criteria sit on boundaries? Give an example.
9. What is the difference between acceptance criteria and the Definition of Done?
10. Describe the three steps of a TDD cycle.
11. What is triangulation in TDD?
12. What's the main risk of writing tests after the code?
13. Name the four phases of a test and where teardown belongs.
14. When do `beforeEach` and `beforeAll` run? Give a use for each.
15. What's the difference between a stub, a spy and a fake?
16. Why is passing the current time into a function better than reading the clock inside it?
17. What does FIRST stand for?
18. Why should an expected value be a literal worked out by hand?
19. What does coverage measure, and what can't it tell you?
20. What is a mutant, and what does it mean when one survives?
21. How does this session connect acceptance criteria to tests?
22. What is the difference between continuous integration, continuous testing and continuous delivery?
:::

::: answers
1. Functional: what the system does ("a return can be requested until the end of the 14th day after delivery"). Non-functional: how well ("checking a request takes under 50 ms").
2. Who (the user, so the team remembers whose problem it is), what (the capability, not a design), why (the benefit, which guides decisions and scope).
3. Independent, Negotiable, Valuable, Estimable, Small, Testable.
4. Good: by rule (the window first, the hygiene exception next), by happy path then exceptions, by data (card then wallet refunds), by role. Bad: into "front end" and "back end", which delivers nothing usable alone.
5. Actor, goal, preconditions, trigger, main flow, alternative flows, exceptions, postconditions.
6. An alternative flow takes a different path but still reaches the goal (cash on delivery asks for a wallet); an exception is a failure and what the system does about it (the rules are broken: show the problems, save nothing).
7. Given an order delivered on 2026-12-01 (Cairo), When the customer requests a return on 2026-12-15, Then it is accepted with 2026-12-15 as the last day (and on 2026-12-16 it is refused).
8. Most bugs are at the edges, and the edge is where people disagree: is day 14 inside? Is exactly 30 minutes free? 999 vs 1,000 EGP for free delivery.
9. Acceptance criteria are specific to one story; the Definition of Done applies to every story (reviewed, tested, documented, deployed).
10. Red: write one small failing test. Green: write the least code to pass it. Refactor: improve the code with all tests passing.
11. Adding a second example so that a hard-coded answer no longer passes, forcing the general implementation.
12. Deriving expected values from the code's output, so the tests confirm its bugs; and missing cases nobody thought of.
13. Setup, exercise, verify, teardown; teardown belongs in `afterEach` (or `afterAll`) so it runs even when an assertion fails.
14. `beforeEach` before every test in its block (fresh state, such as a new temporary folder); `beforeAll` once before them all (expensive read-only setup, such as starting a test database).
15. A stub returns fixed answers; a spy records how it was called so the test can check the calls; a fake is a working, simpler implementation (an in-memory store).
16. The function becomes pure and repeatable: tests pass any moment as a value, with no fake timers, and the result doesn't depend on the day or the zone.
17. Fast, Independent, Repeatable, Self-validating, Timely.
18. A value computed the way the code computes it repeats the code's mistakes; a literal from the rule checks the code against the requirement.
19. Which lines and branches ran during the tests. It can't tell whether anything checked the results: a test with no assertion still covers the code.
20. A copy of the code with one small planted bug. If it survives, no test failed: the tests would miss that bug.
21. Each test that checks a criterion carries its ID in its name; `npm run trace` runs the tests, matches every criterion to its tests, fails if one has no passing test, and writes the traceability matrix.
22. Continuous integration: small changes merged often, each built and checked automatically. Continuous testing: the tests run on every change, not in a phase. Continuous delivery: after the checks, the build is packaged and deployed to test and production environments automatically.
:::

```slide
type: quiz
question: "Which acceptance criterion can be tested?"
options:
  - "Returns work correctly"
  - "Returns are processed quickly"
  - "Given delivery on 1 Dec, When a return is requested on 16 Dec, Then it is refused; last day 15 Dec"
  - "The system shall support returns"
answer: 2
explain: "Real values on the boundary, one action and an observable result: it becomes a test directly."
```

```slide
type: quiz
question: "A test passes on your laptop and fails on CI some nights. Most likely cause?"
options:
  - "CI is slower"
  - "The test depends on the current date or the time zone"
  - "Too many assertions"
  - "The test file is too long"
answer: 1
explain: "new Date() in data or expected values, or local-time arithmetic: fix the date and pass time in."
```

```slide
type: quiz
question: "Coverage is 100%, but a planted bug survives. What does that tell you?"
options:
  - "The bug is in untested code"
  - "Coverage is broken"
  - "Some tests run the code without checking the right result"
  - "Mutation testing is wrong"
answer: 2
explain: "Coverage counts lines that ran; only assertions catch bugs. Add the test that fails with the mutant."
```

```slide
type: quiz
question: "How does the pipeline know a criterion has lost its test?"
options:
  - "It reads the code coverage"
  - "npm run trace finds no passing test named with the criterion's ID"
  - "The linter warns"
  - "It can't"
answer: 1
explain: "IDs in test names connect the spec to the tests; the trace fails when a criterion has no passing test."
```

```slide
type: recap
items:
  - "Specs: goal, scope, numbered rules, stories (who, what, why), a use case with exceptions, IDs everywhere"
  - "Acceptance criteria: Given/When/Then, real values, boundaries, observable results"
  - "TDD: red, green, refactor, from a test list; test-after only from the requirement"
  - "Four phases; teardown in afterEach; builders; dummy, stub, spy, mock, fake; time passed in or faked"
  - "FIRST, literal expectations, examples that tell right from wrong; coverage as a floor, mutation to measure"
  - "IDs in test names, npm run trace, and CI with branch protection keep docs and tests together"
notes: |
  Next course: Getting Started with Git and GitHub. ShopLite milestone 9 part 2: branches, pull requests and the CI from today as the gate.
```
