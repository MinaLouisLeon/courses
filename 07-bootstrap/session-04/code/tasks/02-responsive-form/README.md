# Task 02: a responsive checkout form

Lay out the checkout form with the grid, and make it pleasant on phones.

1. `#checkout`: a `.row` with `g-3`.
2. Widths from `md`: first and last name half each; email 7 and mobile 5; street full width; city 5, governorate 4,
   postcode 3. On phones every field is full width.
3. The mobile number: inside an input group with a `+20` prefix, showing the phone keypad (`inputmode="tel"`). It
   stays `type="text"`: the `tel-national` autocomplete token (the number without the country code) is only valid on
   text inputs.
4. Autocomplete tokens so phones can fill the form: `given-name`, `family-name`, `email`, `tel-national`,
   `address-line1`, `address-level2` (city), `address-level1` (governorate), `postal-code`. The postcode shows the
   number keyboard (`inputmode`).
5. `#actions`: full-width stacked buttons on phones; from `md`, normal buttons at the end of the form.

Open `index.html` in the browser: the **Checks** panel at the bottom of the page shows what's done. Refresh after each change.
