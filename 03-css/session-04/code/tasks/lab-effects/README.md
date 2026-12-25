# Practical lab: advanced CSS effects and animations

Build the **Desk Week** promo page for ShopLite. The HTML and the theme-toggle script are done; write `styles.css`.

| TODO | Technique |
|---|---|
| 1 | **Custom properties**: colour, radius and shadow tokens; a dark theme by overriding them on `[data-theme="dark"]` |
| 2 | **backdrop-filter**: a sticky, frosted-glass header (with a semi-transparent background as the fallback) |
| 3 | **Backgrounds + keyframes**: hero image with an overlay; the title and text fade/slide in on load |
| 4 | **Staggered animation**: cards fade up one after another using `animation-delay: calc(var(--i) * 80ms)` |
| 5 | **Transitions, transforms, filters**: cards lift on hover/focus; images go from greyscale to colour; the discount tag pulses |
| 6 | **Keyframes**: a skeleton loader with a moving shimmer |
| 7 | **Multi-column layout**: the FAQ in columns, with `break-inside: avoid` |
| 8 | **Reduced motion**: with `prefers-reduced-motion: reduce`, nothing moves, and nothing stays invisible |

## Done when

- [ ] The theme toggle switches every colour (and contrast stays above 4.5:1 in both themes)
- [ ] Animations run once on load and don't block reading
- [ ] Hover effects also appear on keyboard focus
- [ ] DevTools → Rendering → emulate reduced motion: everything is visible and still
- [ ] The page works from 320 px to 1400 px
