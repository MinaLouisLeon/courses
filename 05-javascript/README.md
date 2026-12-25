# Course 05: JavaScript Fundamentals

Four sessions that take students from their first variable to a working, interactive shop. Every task is checked
automatically: Sessions 1–3 with `node --test`, Session 4 with a Checks panel in the browser. The course project is
milestone 3 of **ShopLite**: the cart, search and checkout start working.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Introduction to JavaScript | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Control Flow and Functions | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| 3 | Arrays and Objects | `session-03/instructor-guide.pdf` | `session-03/slides.pptx` | `session-03/code/` |
| 4 | DOM Manipulation and Events | `session-04/instructor-guide.pdf` | `session-04/slides.pptx` | `session-04/code/` |
| — | Course project: ShopLite milestone 3 | `project/README.md` | — | `project/starter/`, reference in `../shoplite/` |

Each session's source is `content.md`. Rebuild the PDFs and decks after editing:

```bash
npm run build -- 05-javascript
```

Lint all the course code with `npx eslint 05-javascript` from the root (`eslint.config.js`).

## Topics

**Session 1:** what JavaScript is and where it runs (browser, Node.js) · loading scripts with `defer` and modules ·
statements, comments and the console · variables (`const`, `let`, the old `var`) · the eight data types, strings,
template literals, numbers and `Intl.NumberFormat` · type conversion · arithmetic, assignment, comparison and logical
operators, `===`, `??`, `?.` and the conditional operator

**Session 2:** `if`, `else if`, `else`, guard clauses · `switch`, grouped cases and object lookups · `for`, `while`,
`do...while`, `for...of`, `break` and `continue` · function declarations, expressions and arrow functions, `return`,
callbacks · parameters and arguments, defaults, rest, spread, options objects · global, function and block scope,
closures, pure functions, a first look at modules

**Session 3:** creating and reading arrays · `push`, `pop`, `shift`, `unshift`, `splice`, `slice` and the ES2023
copying methods · `map`, `filter`, `find`, `reduce` and sorting · object literals, properties, methods, shorthand,
destructuring and spread · the `this` keyword · JSON, `try...catch` and `structuredClone`

**Session 4:** the DOM tree · `getElementById`, `querySelector`, `querySelectorAll` · `textContent`, `innerHTML` and
XSS · attributes, `dataset`, `classList`, styles · `createElement`, `<template>`, rendering from data · click, mouse,
keyboard, input, change, focus and submit events · bubbling, delegation, removing listeners, custom events · the
ShopLite milestone 3 lab

## Deprecated → Modern boxes

Blocking scripts and `document.write` → `defer` and modules · `var` → `let`/`const` · `==` → `===` · `for...in` over
arrays → `for...of` · the `arguments` object → rest and default parameters · IIFEs and global namespaces → modules ·
mutating sorts → `toSorted` and friends · `var self = this` → arrow functions · `JSON.parse(JSON.stringify())` →
`structuredClone` · jQuery → the native DOM · `keyCode`/`keypress` → `event.key` · inline `onclick` →
`addEventListener`

## Requirements

Node.js 22 or newer (all code is tested on Node 22; Node 26 is the current LTS), VS Code, and Chrome or Edge with
DevTools.
