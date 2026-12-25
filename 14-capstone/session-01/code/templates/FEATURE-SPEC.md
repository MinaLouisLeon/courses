<!-- From Course 12 (Functional Documentation and Unit Testing). Copy to docs/requirements/<feature>.md in your ShopLite.
     Pick a 3-letter prefix for your criteria (ORD-01, ALR-01, ADR-01…) and name every test with its ID. -->
# Feature: <name>

| | |
|---|---|
| Status | Draft / In review / Approved, <date> |
| Owner | <who decides> |
| Code | <folder> |
| Tests | <files>; traced with `npm run trace` |

## Goal

<The problem, who has it, and how we'll know it's solved. Two or three sentences, no solution yet.>

## Scope

In scope: <…>

Out of scope: <…> (saying what you won't build prevents most arguments later)

## Business rules

- **BR-1** <One rule per line, with its numbers: "within 14 days", "at most 5", "rounded to the nearest pound".>
- **BR-2** <…>

## User stories

### US-1 <Short title>

As a **<role>**, I want **<capability>**, so that **<benefit>**.

Priority: must / should / could. Acceptance criteria: <IDs>.

## Use case

### UC-1 <Verb + object>

| | |
|---|---|
| Actor | <primary actor; secondary systems> |
| Goal | <…> |
| Preconditions | <what must be true before> |
| Trigger | <what starts it> |
| Postconditions | <what is true after success> |

**Main flow**

1. <Actor does …>
2. <System does …>
3. <…>

**Alternative flows**

- 2a. <A different path that still succeeds>

**Exceptions**

- 3a. <What goes wrong, and what the system does>

## Acceptance criteria

### ABC-01 <Title> (US-1, BR-1)

- **Given** <the starting situation, with real values>
- **When** <one action>
- **Then** <an observable result, with real values>
- **And** <another result>

## Non-functional requirements

- **NFR-1** <performance, security, accessibility… with a number>

## Glossary

| Term | Meaning |
|---|---|

## Open questions

- <Who decides, by when>
