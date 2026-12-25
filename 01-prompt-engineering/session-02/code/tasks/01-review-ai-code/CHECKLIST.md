# Checklist: reviewing AI-written code

## Does it exist and does it work?
- [ ] Every imported package is real, maintained and already in `package.json` (check npmjs.com)
- [ ] Every API, hook and function it uses really exists (check the docs)
- [ ] I ran it, and tested the edge cases (empty input, errors, slow network)

## Security
- [ ] No API keys, tokens or passwords in front-end code
- [ ] No `dangerouslySetInnerHTML` with user or server text (XSS)
- [ ] User input is encoded before going into URLs (`encodeURIComponent`)
- [ ] No sensitive data in `localStorage`

## React correctness
- [ ] `useEffect` has the right dependency array and a cleanup when needed
- [ ] Lists have stable, unique `key`s (not the index)
- [ ] Loading and error states are handled
- [ ] No request on every keystroke without a debounce

## Accessibility
- [ ] Clickable things are `<button>` or `<a>`, not `<div onClick>`
- [ ] Inputs have labels
- [ ] Images have `alt`

## Quality
- [ ] I understand every line
- [ ] It does what was asked, and nothing extra
- [ ] Names are clear; no dead code or leftover comments
