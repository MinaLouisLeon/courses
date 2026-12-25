# Practical lab: Building a form with multimedia integration

Build the registration page for **ShopLite Tech Day**. Open `index.html` and complete the four TODOs.

```bash
node server.js      # then open http://localhost:3000
```

1. **TODO 1:** an invitation `<video>`: poster, controls, two sources (WebM, MP4), English captions (default) and Arabic
   subtitles, and a fallback download link.
2. **TODO 2:** a transcript in `<details>` under the video.
3. **TODO 3:** the registration form (`id="register-form"`), with every field listed in the comment. Use the right
   input types, `autocomplete`, `required`, `minlength`, `pattern`, `min`/`max`, `maxlength`, `fieldset`/`legend`
   for the radio buttons and checkboxes, and a hint linked with `aria-describedby`.
4. **TODO 4:** an `<audio>` player with two sources and a fallback link.

The script at the bottom already sends the form with `fetch` when it's valid. The server prints what it received in
the terminal, and the page shows a confirmation.

## Done when

- [ ] Video plays; captions and Arabic subtitles can be switched on
- [ ] Submitting the empty form shows the browser's messages on the first invalid field
- [ ] A complete form shows "You're registered…" and the terminal shows every field
- [ ] Everything works with the keyboard only
- [ ] `npx html-validate index.html` shows no errors
