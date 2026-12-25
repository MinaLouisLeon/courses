# A reusable page template

`index.html` is a template you can copy for every new page. It has:

- a complete `<head>`: charset, viewport, description, title, favicon, a (commented) stylesheet link,
- a **skip link** so keyboard users can jump straight to the content,
- `<header>` with logo and `<nav>` (`aria-current="page"` marks the current page),
- `<main id="main">` with one `<h1>`,
- `<footer>`.

## Make VS Code type it for you

`vscode/html.code-snippets` is a **project snippet**. Rename the `vscode` folder to `.vscode` (with the dot), open this
folder in VS Code, create a new `.html` file, type `page` and press Tab. Tab again to jump between the language, description and title.

To use it in every project: *File → Preferences → Configure User Snippets → html.json* and paste the snippet there.

Emmet's `!` gives you a minimal skeleton; your own snippet gives you **your** standard page.
