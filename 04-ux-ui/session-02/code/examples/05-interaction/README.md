# Example 05: interaction design, live

`index.html` has six demos. Use the mouse, then the keyboard only.

| Demo | Principle |
|---|---|
| 1. Button states | Design every state: default, hover, focus, pressed, disabled, loading |
| 2. Add to cart | **Feedback**: show progress, then confirm; `role="status"` tells screen readers too |
| 3. Remove from cart | **Error tolerance**: an undo is kinder and faster than "Are you sure?" |
| 4. Phone field | **Validation timing**: on leaving the field, with a fix; the error clears as soon as it's fixed |
| 5. Two phones | **Fitts's law**: big, close targets are faster; tiny corner links are slow and error-prone |
| 6. Response times | 0.1 s feels instant, 1 s keeps flow, 10 s needs progress (Nielsen's response-time limits) |

The JavaScript is short and commented; the JavaScript course covers it properly. The disabled state uses
`aria-disabled` rather than `disabled` while loading, so the button keeps keyboard focus.
