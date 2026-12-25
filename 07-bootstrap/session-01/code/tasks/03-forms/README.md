# Task 03: style the registration form

The registration form works, but it's unstyled: every field runs together on one line. Rebuild it with Bootstrap's form
classes:

1. Make the form a grid: `class="row g-3 needs-validation"`, with each field in a `.col-12` or `.col-md-6`.
2. `.form-label` on labels, `.form-control` on inputs, `.form-select` on the select.
3. A floating label for Full name; an input group joining `+20` to the mobile number.
4. The password hint as `.form-text`, linked to the input with `aria-describedby`.
5. The offers checkbox as a switch; both checkboxes in `.form-check`.
6. An `.invalid-feedback` message for every required field. Submit the empty form to see them.
7. A full-width primary submit button.

Open `index.html` in the browser: the **Checks** panel at the bottom of the page shows what's done. Refresh after each change.
