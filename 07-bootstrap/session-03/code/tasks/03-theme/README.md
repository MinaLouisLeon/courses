# Task 03: a ShopLite theme with CSS variables

Restyle the page in ShopLite's colours using **only CSS variables**, in the `<style>` block in the `<head>`. Don't
change the HTML, and don't write `color:` or `background-color:` rules: set Bootstrap's variables instead.

1. On `:root` (and `[data-bs-theme="light"]`): `--bs-primary` and `--bs-primary-rgb` (ShopLite orange, `#ff6b3d` =
   `255, 107, 61`), link colours (`--bs-link-color`, `--bs-link-color-rgb`, `--bs-link-hover-color`) in a darker orange
   that reaches 4.5:1 contrast (for example `#c2410c`), and `--bs-border-radius: 0.75rem`.
2. On `.btn-primary`: the `--bs-btn-*` variables for an orange button with **dark** text (`#14162b`), plus hover and
   active colours. White text on this orange fails the contrast check.
3. On `.btn-outline-primary`: an orange border, dark-orange text, and an orange hover background.

Open DevTools on a button to see the `--bs-btn-*` variables it reads.

Open `index.html` in the browser: the **Checks** panel at the bottom of the page shows what's done. Refresh after each change.
