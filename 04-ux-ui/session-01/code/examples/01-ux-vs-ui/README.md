# Example 01: UX vs UI, the same checkout step twice

Open both pages side by side (Live Server, or double-click). They ask for the same thing: delivery details for a
ShopLite order.

| File | What it shows |
|---|---|
| `pretty-but-painful.html` | Polished **UI** (gradients, spacing, a trendy thin font) with poor **UX** |
| `plain-but-usable.html` | Plain UI, good UX: people finish the task quickly and without mistakes |

## Demo script

1. Show the painful page for five seconds. Ask: "Does it look good?" Most people say yes.
2. Ask a volunteer to fill it in on the projector, thinking aloud. Use the phone number `010 1234 5678` (with spaces).
3. Count the problems together, then open the usable version and repeat.
4. Run `npx html-validate pretty-but-painful.html` from the repo root: the validator already catches the missing
   labels. Tools find some UX problems; people find the rest.

## The problems (answer key)

| # | Painful version | Usable version |
|---|---|---|
| 1 | Placeholders instead of labels: the hint disappears as soon as you type | Visible labels above every field |
| 2 | Very light grey text (about 2.6:1; the placeholders 1.5:1) and a thin font | Dark text, normal weight, 4.5:1 or more |
| 3 | No focus outline: keyboard users can't see where they are | A clear teal focus ring |
| 4 | Phone must be exactly 11 digits; spaces are rejected with a vague browser message | Spaces allowed, a hint with an example, `type="tel"` for the phone keypad |
| 5 | Forced account (password) and a date of birth nobody needs | Guest checkout; only what delivery needs; email optional |
| 6 | Delivery fee "calculated later": a surprise at the last step | Delivery fee and date shown from the start |
| 7 | **Reset** next to **Submit**, same style: one slip clears the form | One clear primary button; "Back to cart" is a link |
| 8 | "SUBMIT" says nothing about what happens next | "Continue to payment" |
| 9 | Tiny checkbox (10px) and tiny text | 24px checkbox, 44px+ fields and button |
| 10 | Governorates in no order | Alphabetical, with `autocomplete` so the browser can fill it |
| 11 | "Step 1 / 4": a long process | Two steps, named |
| 12 | All caps with wide letter spacing: slow to read | Sentence case |

None of these are about colours or taste. That's the difference: **UI** is how it looks and what you touch,
**UX** is whether people can do what they came for, and how they feel doing it.
