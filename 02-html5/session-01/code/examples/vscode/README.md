# VS Code for HTML

## Extensions to install

| Extension | Why |
|---|---|
| **Live Server** (Ritwick Dey) | Opens your page at `http://localhost` and reloads it every time you save |
| **Prettier – Code formatter** | Formats your HTML consistently when you save |
| **HTMLHint** or **html-validate** | Underlines HTML mistakes as you type |
| **Auto Rename Tag** | Rename an opening tag and the closing tag changes too (VS Code can also do this with the `editor.linkedEditing` setting) |

Emmet (HTML shortcuts) is **built in**: no extension needed.

## Useful settings

Copy `settings.json` into `.vscode/settings.json` in your project, or into your user settings.

## Shortcuts (Windows / macOS)

| Action | Windows | macOS |
|---|---|---|
| New HTML page skeleton | type `!` then Tab | type `!` then Tab |
| Open a file quickly | Ctrl+P | Cmd+P |
| Command palette | Ctrl+Shift+P | Cmd+Shift+P |
| Toggle comment | Ctrl+/ | Cmd+/ |
| Format document | Shift+Alt+F | Shift+Option+F |
| Duplicate line | Shift+Alt+↓ | Shift+Option+↓ |
| Move line | Alt+↑/↓ | Option+↑/↓ |
| Multi-cursor | Alt+Click | Option+Click |
| Select next match | Ctrl+D | Cmd+D |
| Wrap with a tag (Emmet) | Command palette → *Emmet: Wrap with Abbreviation* | same |

## Emmet examples

| Type this, then Tab | You get |
|---|---|
| `!` | full HTML5 page skeleton |
| `ul>li*3` | a list with three items |
| `nav>ul>li*3>a` | a nav with three links |
| `p.lead` | `<p class="lead"></p>` |
| `section#about` | `<section id="about"></section>` |
| `img[alt="Logo"]` | `<img src="" alt="Logo">` |
| `lorem20` | 20 words of placeholder text |
