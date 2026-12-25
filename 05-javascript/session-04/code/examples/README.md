# Session 4 examples

These run in the browser. Open each `index.html` (double-click works, or use VS Code's Live Server), then open DevTools
(F12) to watch the Elements panel and the Console.

| Folder | Topic |
|---|---|
| `01-the-dom/` | The DOM tree, nodes, moving between parents, children and siblings |
| `02-selecting/` | `getElementById`, `querySelector`, `querySelectorAll`, `closest`, `matches`, live vs static lists |
| `03-modifying/` | `textContent` vs `innerHTML` (and XSS), attributes, `dataset`, `classList`, `style`, `disabled` |
| `04-creating/` | `createElement`, `append`, `prepend`, `before`/`after`, `<template>`, `insertAdjacentHTML`, `remove`, `replaceChildren` |
| `05-events/` | `click`, `mouseenter`/`mouseleave`, `keydown` with `event.key`, `input`, `change`, `focus`/`blur`, `submit` |
| `06-listeners/` | Bubbling and capture, delegation, `once`, removing listeners, `AbortController`, custom events |
| `legacy/` | Inline `onclick`, `onkeypress` with `keyCode`, the `onclick` property, jQuery |

The examples and tasks use classic `defer` scripts, so they work straight from disk. (Pages with `type="module"`
scripts, like ShopLite, need a local server: browsers block modules on `file://` addresses.)
