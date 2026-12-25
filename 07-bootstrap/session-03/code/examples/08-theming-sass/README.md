# A Sass theme

```bash
npm install
npm run build:css      # scss/shoplite.scss → css/shoplite.css
```

`css/shoplite.css` is already built, so `index.html` works straight away. Change `$primary` or add a colour to
`$theme-colors`, rebuild, and refresh.

- `$theme-colors` generates every coloured component and utility, so a new key (`"brand"`) creates `.btn-brand`,
  `.btn-outline-brand`, `.text-bg-brand`, `.bg-brand`, `.border-brand` and `.text-brand`. Alerts and list groups use
  separate subtle-colour maps in 5.3, so `.alert-brand` needs those maps extended too.
- `$min-contrast-ratio: 4.5` makes Bootstrap choose dark text on the orange buttons, so they pass WCAG AA contrast.
- `$utilities` adds to Bootstrap's utility API.
- `--quiet-deps` hides deprecation warnings from inside Bootstrap's own files (it still uses `@import` internally).
