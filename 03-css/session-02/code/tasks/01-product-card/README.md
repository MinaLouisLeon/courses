# Task: Product card

Style the card in `styles.css` without changing the HTML.

1. **Box model:** a 300 px wide card, white background, padding, a border radius, and a soft shadow.
2. **Image:** fills the card's width, keeps a 4:3 shape with `aspect-ratio` and `object-fit: cover`, rounded corners.
3. **Positioning:** the `-10%` badge sits in the image's top corner (`position: absolute` inside the positioned link).
4. **Pseudo-elements:** make the whole card clickable by stretching the link's `::after` over the card
   (the "stretched link" pattern), and add a small accent line under the name with `::after` on `.name`.
5. **Pseudo-classes:** on `:hover` and `:focus-within` the card lifts (`translate`) and the shadow grows;
   the link has a visible `:focus-visible` style.
6. **Transitions:** smooth (about 0.2 s), and turned off with `prefers-reduced-motion: reduce`.
7. **Price:** the new price bold and orange; the old price smaller and grey.

**Careful:** the button must still be clickable on top of the stretched link (give it `position: relative` and a
`z-index`).
