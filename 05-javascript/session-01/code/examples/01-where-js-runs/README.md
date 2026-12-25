# Example 01: where JavaScript runs

| Place | How | Try |
|---|---|---|
| A web page | `<script src="script.js" defer>` | Open `index.html` with Live Server, open DevTools → Console, click the button |
| The browser console | Type code and press Enter | `2 + 3`, `"ShopLite".toUpperCase()`, `document.title` |
| Node.js | `node file.js` in a terminal | `node hello.js` |
| The Node.js REPL | Type `node` and press Enter | `Math.max(3, 9, 4)`, then `.exit` |

The language is the same everywhere; what changes is the **environment**: browsers give you `document` and `window`,
Node.js gives you `process`, files and servers.
