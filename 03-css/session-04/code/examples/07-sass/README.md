# Sass example

```bash
npm install
npm run build       # src/main.scss → dist/main.css
npm run watch       # rebuild on every save
npm run build:min   # compressed output for production
```

| File | Shows |
|---|---|
| `src/_tokens.scss` | Variables and maps |
| `src/_mixins.scss` | Mixins with parameters and `@content` (a breakpoint helper, a focus ring) |
| `src/_functions.scss` | A function: `rem(24px)` → `1.5rem` |
| `src/_index.scss` | `@forward` to re-export partials |
| `src/components/_button.scss` | Nesting, `&`, `@each`, interpolation `#{}`, `color.adjust()` |
| `src/components/_card.scss` | A placeholder selector and `@extend`, nested selectors, Sass maths |
| `src/main.scss` | `@use` modules; tokens output as CSS custom properties |

Open `dist/main.css` after building to see what Sass produced. In a Vite/React project, install `sass` and import
`.scss` files directly: Vite compiles them for you.
