# Accessible navigation activity

Work in pairs. The HTML and the small `menu.js` (a disclosure button) are done. Write `styles.css` so the navigation
works for **everyone**, then test it with each method below.

## Checklist

1. Header: logo and navigation in a flex row; the navigation list reset and laid out with Flexbox.
2. Links and the "Shop" button look the same, with at least **44 px** tall click areas.
3. Hover styles, a clear `:focus-visible` ring (3:1 contrast against the background) and an `aria-current="page"` style.
4. The submenu is `position: absolute` under its button, above the content (`z-index`), with a shadow.
5. The chevron rotates when `button[aria-expanded="true"]`: style from the ARIA state, not an extra class.
6. A skip link that appears on focus.
7. No transitions with `prefers-reduced-motion: reduce`; borders stay visible with `forced-colors: active`.

## Test it

- [ ] **Mouse:** open and close the menu; click outside to close it.
- [ ] **Keyboard only:** Tab to "Shop", press Enter, Tab through the links, Escape closes and returns focus.
- [ ] **Screen reader** (NVDA, VoiceOver or Narrator): the button says "Shop, collapsed / expanded".
- [ ] **Zoom 200%:** nothing is cut off or overlaps.
- [ ] **Contrast:** check text and focus colours in DevTools.
