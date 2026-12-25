# Bootstrap with npm and Sass

```bash
npm install
npm run build:css      # scss/custom.scss → css/custom.css
```

`css/custom.css` is already built, so `index.html` works before you install anything. Change a colour in
`scss/custom.scss`, run `npm run build:css` again, and refresh.

In a Vite project (the React course), install Bootstrap the same way and import it in `main.tsx`:

```ts
import "./custom.scss";                       // or "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js";
```

`--quiet-deps` hides warnings that come from inside Bootstrap's own Sass files: Bootstrap 5.3 still uses `@import`
internally, which Dart Sass now reports as deprecated. Your own files use `@use`.
