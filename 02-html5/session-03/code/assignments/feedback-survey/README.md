# Assignment: Customer feedback survey

Build a feedback survey page for ShopLite customers.

## Requirements

1. A short intro video **or** audio message at the top, with captions (for video) or a transcript (for audio).
   You can reuse the media files from the session examples.
2. A survey form with at least **eight** questions using at least **seven** different input types or controls, for
   example: rating (`range` or radio buttons), date of purchase (`date`), order number (`pattern`), product (`select`),
   "what did you like?" (checkboxes), comments (`textarea` with `maxlength`), a screenshot (`file` with `accept`),
   email (optional), consent (required checkbox).
3. Correct labels for every control; `fieldset`/`legend` for groups; hints linked with `aria-describedby`.
4. Built-in validation on at least five fields, and **one custom message** with `setCustomValidity`
   (for example: "Please tell us why" when the rating is below 3 and the comment is empty).
5. The form submits with `fetch` to the forms server (`/api/survey`) and shows a thank-you message.
6. No validator errors; works with the keyboard only.

## Grading

| Criterion | Points |
|---|---|
| Media with captions or transcript | 15 |
| Variety and correct use of input types and attributes | 25 |
| Labels, grouping and hints (accessibility) | 20 |
| Validation, including one custom message | 20 |
| Submission works with a clear confirmation | 10 |
| Valid HTML, keyboard-friendly | 10 |
