# Session 3 code: Forms and Multimedia

Some examples need a web server. Either use **Live Server** in VS Code, or run the tiny server included in the
examples that submit forms:

```bash
cd examples/04-submissions     # or tasks/lab-event-registration, solutions/lab-event-registration
node server.js                 # Node.js 20+, no npm install needed
# open http://localhost:3000
```

| Folder | What's inside |
|---|---|
| `examples/01-forms-basic/` | A contact form: labels, text, textarea, select, radio, checkbox, buttons |
| `examples/02-input-types/` | Every HTML5 input type and the most useful attributes |
| `examples/03-validation/` | Built-in validation, `:user-invalid`, custom messages with the Constraint Validation API |
| `examples/04-submissions/` | GET vs POST, a results page, and `fetch` + `FormData`, with a small local server |
| `examples/05-media/` | `<video>` and `<audio>` with several sources, a poster and captions in two languages |
| `examples/06-custom-controls/` | Your own accessible video controls with JavaScript |
| `examples/07-accessibility/` | An accessible form and accessible media, side by side with the rules |
| `tasks/lab-event-registration/` | Practical lab: an event page with a video and a registration form |
| `solutions/lab-event-registration/` | The finished lab |
| `assignments/feedback-survey/` | Homework: a customer feedback survey |
