# ShopLite milestone 2: starter

Copy these into **your own** milestone 1 project (or into the reference milestone 1 from
`../../02-html5/project/reference-m1-html5.zip` if you need a fresh start):

| Copy | What it is |
|---|---|
| `scss/` | The folder structure and cascade layers, ready. `abstracts/_tokens.scss` is the brand kit (colours, spacing, radius, breakpoints). Every other partial has a TODO |
| `images/hero-*` | A text-free hero background with the same file names: copy over your milestone 1 images (those have words baked in) |
| `js/menu.js` | The small-screen menu script (JavaScript isn't part of this course, so it's given) |
| `package.json` | Merge its `scripts` and `devDependencies` into yours |
| `HTML-HOOKS.md` | The classes and wrappers to add to your pages |

```bash
npm install
npm run watch:css      # rebuilds css/styles.css on every save
npm start              # http://localhost:3000
```

The starter compiles as it is: `npm run build:css` produces an almost empty stylesheet. Fill in the partials one
session at a time (see the checkpoints in `../README.md`).
