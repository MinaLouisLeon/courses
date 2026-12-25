# Task 2: Navigation and product grid

Complete the five TODOs in `styles.css`. Don't change the HTML.

- The header is a **flex** row: logo, navigation, and the cart pushed right with `margin-left: auto`.
- The current page link is highlighted using `a[aria-current="page"]`, not an extra class.
- The product list is a **grid**: `repeat(auto-fill, minmax(220px, 1fr))`. Resize the window: the number of columns changes
  by itself.
- Cards have a border, rounded corners and padding; prices are bold in an accent colour.
- Links show a focus outline when you use <kbd>Tab</kbd>.

**Stretch:** make each card a flex column so the prices line up at the bottom, whatever the length of the name.
