# Assignment: Offline task board

Build a small task board (To do / Doing / Done) that works offline and remembers its tasks.

## Requirements

1. **Add tasks** with a form (label, validation, `maxlength`).
2. **Drag and drop** tasks between columns, **and** a keyboard alternative (Move buttons), with a status message
   announced to screen readers (`role="status"`).
3. **localStorage**: tasks and their columns are saved and restored; handle bad or missing data with `try/catch`.
4. **SVG icons** (inline or a `<use>` sprite) for the buttons, with correct accessibility (`aria-hidden` on decorative
   icons, an accessible name on icon-only buttons).
5. A small **canvas** chart showing how many tasks are in each column, updated whenever a task moves.
6. **Offline**: a service worker caches the app; a web app manifest with name, colours and icons.
7. No validator errors.

## Grading

| Criterion | Points |
|---|---|
| Add tasks with an accessible, validated form | 10 |
| Drag and drop plus keyboard alternative | 25 |
| localStorage save/restore, robust to bad data | 20 |
| Accessible SVG icons | 10 |
| Canvas chart that updates | 15 |
| Works offline (service worker + manifest) | 15 |
| Valid, clean code | 5 |
