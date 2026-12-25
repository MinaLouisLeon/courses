# Example 2: An RCTF prompt (Role, Context, Task, Format)

## Vague version

```text
make a login page
```

## RCTF version

```markdown
You are a senior React developer who writes accessible, simple code.

Context:
- React 19 with Vite, function components only
- Styling with CSS modules, no UI library
- The form will call an existing function: login(email, password) that returns a Promise

Task:
Write a LoginForm component with:
- email and password fields with visible labels
- validation: email format, password at least 8 characters
- an error message under each invalid field
- a submit button that is disabled while login() is running

Format:
Return two files, LoginForm.jsx and LoginForm.module.css, each in its own code block.
No explanation before or after the code.
```

## What changed

| Part | Added |
|---|---|
| Role | senior React developer, accessible and simple code |
| Context | versions, styling approach, existing `login()` function |
| Task | exact fields, validation rules, error messages, button state |
| Format | which files, code only |
