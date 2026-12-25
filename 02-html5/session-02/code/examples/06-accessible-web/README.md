# Accessible web: bad vs good

| Problem in `bad.html` | Fix in `good.html` | Who it helps |
|---|---|---|
| No `lang` on `<html>` | `lang="en"` | Screen readers pronounce words correctly |
| No viewport, vague title "shop" | viewport meta, `Keyboards | ShopLite` | Mobile users, everyone with many tabs |
| Navigation made of `<span onclick>` | Real links in a `<nav>` list | Keyboard and screen-reader users |
| Heading made with a big `<div>` | `<h1>` | Screen-reader users navigating by headings |
| Image without `alt` | Descriptive `alt` | Blind users, slow connections |
| Light grey text (`#bbb` on white) | Normal text colour, `<strong>` for importance | People with low vision; everyone in sunlight |
| Skips from page title to `<h4>` | `<h2>` | Clear outline |
| "Click here" link | Descriptive link text | Screen-reader users listing links |
| Input with only a placeholder | A visible `<label>` | Everyone: placeholders disappear when you type |
| `<div onclick>` button | `<button>` | Keyboard users (Tab + Enter), screen readers |
| No skip link | Skip link to `<main>` | Keyboard users |

## Test it yourself

1. **Keyboard:** unplug the mouse. Press Tab through both pages. On `bad.html` you can't reach the nav or the button.
2. **Lighthouse:** DevTools → Lighthouse → *Accessibility* → Analyze. Compare the scores.
3. **Screen reader:** NVDA (Windows, free) or VoiceOver (Mac: Cmd+F5). List the headings and links.
