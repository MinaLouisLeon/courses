# Vendor files

Local copies, so every example works offline and when opened straight from the file system (`file://`).

| Folder | Version | From |
|---|---|---|
| `bootstrap/` | Bootstrap 5.3.9 | `npm install bootstrap@5.3.9`, files from `node_modules/bootstrap/dist/` |
| `bootstrap-icons/` | Bootstrap Icons 1.13.2 | `npm install bootstrap-icons@1.13.2`, files from `node_modules/bootstrap-icons/font/` |

Both are MIT-licensed (see each folder's `LICENSE`). Don't edit these files: customise Bootstrap with your own CSS or
with Sass instead (Session 3).

`bootstrap-icons.svg` is the sprite. Browsers refuse to load sprite icons (`<use href="...svg#cart">`) from `file://`
pages, so open pages that use it through a local server (`npx serve .` or VS Code's Live Server).
