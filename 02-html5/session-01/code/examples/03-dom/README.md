# The DOM: demo

1. Open `index.html` in the browser and press F12 → **Elements**. Expand the tree.
2. Click **Add "Eggs"**: a new `<li>` appears in the Elements panel. The HTML file did not change; the DOM did.
3. In Elements, double-click "Milk" and change the text: the page changes. Reload: it's back. You edited the DOM,
   not the file.
4. Open the **Console** and type:
   ```js
   document.querySelectorAll("li").length
   document.querySelector("h1").textContent = "My list"
   ```
5. Key message: **HTML file → browser parses it → DOM tree → what you see.**
