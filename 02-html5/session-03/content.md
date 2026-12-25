---
track: React Track
course: HTML5 Essentials
courseShort: HTML5
courseNo: "02"
session: 3
title: Forms and Multimedia
subtitle: Collecting data with accessible, validated forms, and adding audio and video
glyph: "<form>"
version: "1.0"
objectives:
  - Build forms with labels, text fields, selects, radio buttons, checkboxes and buttons
  - Choose the right HTML5 input type and attributes for each piece of data
  - Validate input with HTML attributes and with the Constraint Validation API
  - Explain GET vs POST, and submit forms normally and with `fetch` + `FormData`
  - Add audio and video with several sources, a poster, captions and subtitles
  - Build custom media controls, and make forms and media accessible
prerequisites:
  - "Sessions 1–2: page structure, useful tags, accessibility basics"
  - "Node.js 20+ installed (to run the small forms server), or VS Code Live Server"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: forms, input types, validation, submissions (with a local server), media, custom controls, accessibility"
  - "`code/tasks/lab-event-registration/` and `code/solutions/`: the practical lab"
  - "`code/assignments/feedback-survey/`: customer feedback survey"
outline:
  - Creating Forms in HTML5
  - Form Input Types and Attributes
  - Form Validation Techniques
  - Handling Form Submissions
  - "Integrating Multimedia: Audio and Video Elements"
  - Customizing Media Controls
  - Accessibility Considerations for Forms and Multimedia
  - "Practical Lab: Building a Form with Multimedia Integration"
flow:
  - "Review: Session 2 sites"
  - Building forms
  - Input types and attributes
  - Validation
  - Submissions
  - Audio and video
  - Custom controls and accessibility
  - "Practical lab: event registration"
  - Quiz and recap
titleNotes: |
  Ask two or three students to open their published sites from the Session 2 assignment on the projector.
  Then ask: "Which websites did you fill in a form on this week?" (login, search, checkout, registration…).
  Forms are how websites collect information, and today they also learn to add audio and video.
agendaNotes: |
  Two big topics: forms (building, input types, validation, submitting) and multimedia (audio, video, custom
  controls). Accessibility runs through both. The practical lab combines everything in one page.
---

# Forms and Multimedia

Forms are how users **send** information to a website: searching, logging in, checking out, contacting support.
Audio and video let a page **show** much more than text and images. HTML5 made both far more powerful: new input types,
built-in validation, and native `<audio>` and `<video>` elements that work without plugins.

::: tip
Most examples work with Live Server. The **submission** examples and the **lab** include a tiny Node.js server
(`node server.js`, no `npm install` needed) that receives the forms and shows what the browser sent. Check that Node.js
is installed on the lab computers before the session.
:::

::: ar
ابدأ بعرض موقعين أو ثلاثة من واجب السيشن الثانية. ثم اسأل: ما النماذج (forms) التي ملأتموها هذا الأسبوع؟ تسجيل دخول، بحث، دفع، تسجيل...
الـ forms هي طريقة الموقع لاستقبال البيانات من المستخدم، والصوت والفيديو يضيفان محتوى أغنى. تأكد قبل السيشن أن Node.js مثبت على أجهزة المعمل لأن أمثلة الإرسال تحتاجه.
:::

```slide
type: section
title: Creating Forms in HTML5
subtitle: The building blocks of every form
```

## Creating Forms in HTML5

A form is a `<form>` element containing **controls** (fields and buttons). When the user submits it, the browser
collects every control's `name` and value and sends them to the address in `action`.

```html title=contact.html
<form action="/submit" method="post">
  <label for="name">Full name</label>
  <input id="name" name="name" type="text" autocomplete="name" />

  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" />

  <label for="message">Message</label>
  <textarea id="message" name="message" rows="5"></textarea>

  <button type="submit">Send message</button>
</form>
```

### The key attributes

| Attribute | On | Meaning |
|---|---|---|
| `action` | `<form>` | Where to send the data (a URL). Defaults to the current page |
| `method` | `<form>` | `get` or `post` (see "Handling Form Submissions") |
| `name` | each control | The key the data is sent under. **No `name`, no data.** |
| `id` + `for` | control + `<label>` | Links a label to its control |
| `value` | control | The value sent (for radios, checkboxes and options, the value you choose) |

### Labels

Every control needs a **label**. Link them with `for` on the label and the same `id` on the control:

- clicking the label focuses (or ticks) the control, which makes small checkboxes easy to hit,
- screen readers read the label when the control gets focus.

A `placeholder` is **not** a label: it disappears when you type, often has poor contrast, and some screen readers skip it.

### The main controls

| Control | HTML | Use for |
|---|---|---|
| Single-line text | `<input type="text">` | Names, short answers |
| Multi-line text | `<textarea rows="5">` | Messages, comments |
| Dropdown | `<select>` + `<option>` (+ `<optgroup>`) | One choice from a long list |
| Radio buttons | `<input type="radio">` with the **same `name`** | One choice from a few options |
| Checkbox | `<input type="checkbox">` | Yes/no, or several choices |
| Buttons | `<button type="submit">`, `type="reset"`, `type="button"` | Submit, clear, or run JavaScript |

### Grouping with fieldset and legend

Radio buttons and related checkboxes belong in a `<fieldset>` with a `<legend>` that asks the question. Screen readers
read the legend with each option ("How should we reply? By email, radio button, 1 of 2").

```html
<fieldset>
  <legend>How should we reply?</legend>
  <input id="reply-email" type="radio" name="reply" value="email" checked />
  <label for="reply-email">By email</label>
  <input id="reply-phone" type="radio" name="reply" value="phone" />
  <label for="reply-phone">By phone</label>
</fieldset>
```

### Buttons

Always give buttons a `type`. A `<button>` inside a form is `type="submit"` by default, so a button meant for JavaScript
(`type="button"`) can accidentally submit the form. Avoid `type="reset"` in most forms: users click it by mistake and
lose everything.

```slide
type: code
title: A first form
lang: html
file: contact.html
steps:
  - caption: "`<form>`: **action** is where the data goes; **method** is how it's sent."
    highlight: "1,6"
    code: |
      <form action="/submit" method="post">



        <button type="submit">Send message</button>
      </form>
  - caption: "Each control has a **name** (the data key) and a **label** linked with `for`/`id`."
    highlight: "2-3"
    code: |
      <form action="/submit" method="post">
        <label for="name">Full name</label>
        <input id="name" name="name" type="text" autocomplete="name" />


        <button type="submit">Send message</button>
      </form>
  - caption: "`<textarea>` for longer text. Submit sends `name=…&message=…`."
    highlight: "4-5"
    code: |
      <form action="/submit" method="post">
        <label for="name">Full name</label>
        <input id="name" name="name" type="text" autocomplete="name" />
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="5"></textarea>
        <button type="submit">Send message</button>
      </form>
notes: |
  Emphasise "no name, no data": a field without a name attribute is not sent at all. It's the most common beginner bug.
  The full contact form is in code/examples/01-forms-basic.
```

```slide
type: cards
title: The main form controls
cards:
  - title: "<input> + <textarea>"
    text: "Single-line and multi-line text."
    icon: "Aa"
  - title: "<select>"
    text: "One choice from a long list. `<optgroup>` groups options."
    icon: "▾"
  - title: Radio buttons
    text: "One choice from a few options. **Same `name`**."
    icon: "◉"
    color: teal
  - title: Checkboxes
    text: "Yes/no, or several choices."
    icon: "☑"
notes: |
  Rule of thumb: 2–5 options → radio buttons (all visible); more than about 6 → select.
```

```slide
type: code
title: Labels, fieldsets and buttons
lang: html
file: contact.html
steps:
  - caption: "Radio buttons share a **name**; `<fieldset>` + `<legend>` asks the question."
    highlight: "1-2,7"
    code: |
      <fieldset>
        <legend>How should we reply?</legend>
        <input id="reply-email" type="radio" name="reply" value="email" checked />
        <label for="reply-email">By email</label>
        <input id="reply-phone" type="radio" name="reply" value="phone" />
        <label for="reply-phone">By phone</label>
      </fieldset>
  - caption: "Always set a button's **type**: `submit` sends, `button` is for JavaScript."
    highlight: "9-10"
    code: |
      <fieldset>
        <legend>How should we reply?</legend>
        <input id="reply-email" type="radio" name="reply" value="email" checked />
        <label for="reply-email">By email</label>
        <input id="reply-phone" type="radio" name="reply" value="phone" />
        <label for="reply-phone">By phone</label>
      </fieldset>

      <button type="submit">Send message</button>
      <button type="button" id="preview">Preview</button>
notes: |
  Click a label in the example page: the radio gets selected. That's the for/id link working. Mention that the
  screen reader reads "How should we reply? By email, radio button, checked, 1 of 2".
```

::: ar
الـ form يحتوي على عناصر تحكم (controls). عند الإرسال يجمع المتصفح اسم وقيمة كل عنصر ويرسلها إلى العنوان في `action`.
القاعدة الأهم: العنصر بدون `name` لا يُرسل أصلًا. وكل عنصر يحتاج `<label>` مربوط بـ `for` و`id`، والـ placeholder ليس بديلًا عن الـ label.
أزرار الراديو تشترك في نفس الـ `name`، ونجمعها داخل `<fieldset>` مع `<legend>`. ودائمًا نحدد `type` للزر.
:::

```slide
type: section
title: Form Input Types and Attributes
subtitle: The right control for every kind of data
```

## Form Input Types and Attributes

HTML5 added many `type` values for `<input>`. The right type gives users the **right keyboard** on phones, a
**picker** where useful, and **free validation**.

### Input types

| Type | Gives you | Example use |
|---|---|---|
| `text` | Plain text | Name |
| `email` | Email validation, `@` keyboard on phones | Email |
| `tel` | Phone keypad on phones (no format check) | Mobile number |
| `url` | URL validation | Website |
| `password` | Hidden characters | Password |
| `search` | Search styling, clear button | Site search |
| `number` | Numeric keypad, up/down arrows, `min`/`max`/`step` | Quantity |
| `range` | A slider | Rating, volume |
| `date`, `time`, `datetime-local`, `month`, `week` | Date and time pickers | Delivery date |
| `color` | Colour picker | Product colour |
| `file` | File chooser; `accept="image/*"`, `multiple` | Upload a photo |
| `checkbox`, `radio` | Choices | Options |
| `hidden` | A value the user doesn't see | An order id |

Use `number` only for real quantities. For codes and IDs that *look* like numbers (card numbers, verification codes),
use `type="text"` with `inputmode="numeric"`: it shows the number keyboard without the up/down arrows and doesn't drop
leading zeros.

### Suggestions with datalist

```html
<label for="city">City</label>
<input id="city" name="city" list="cities" />
<datalist id="cities">
  <option value="Cairo"></option>
  <option value="Alexandria"></option>
</datalist>
```

The user can pick a suggestion or type something else.

### Useful attributes

| Attribute | What it does |
|---|---|
| `required` | Must be filled in |
| `minlength`, `maxlength` | Text length limits |
| `min`, `max`, `step` | Number and date limits |
| `pattern` | A regular expression the value must match, e.g. `01[0-9]{9}` |
| `placeholder` | Example text inside the field (not a label!) |
| `autocomplete` | What the field is (`name`, `email`, `tel`, `street-address`, `new-password`, `one-time-code`…), so browsers can fill it in |
| `inputmode` | Which keyboard to show (`numeric`, `decimal`, `email`, `tel`) |
| `readonly` | Can't be edited, **but is sent** |
| `disabled` | Can't be edited and is **not sent** |
| `autofocus` | Focus this field when the page loads (use rarely: it can confuse screen-reader users) |
| `multiple` | Several files or emails |
| `accept` | File types allowed, e.g. `image/*`, `.pdf` |

`autocomplete` saves users a lot of typing on phones, and helps people with motor or memory difficulties.

```slide
type: cards
title: Pick the right input type
cards:
  - title: "email / tel / url"
    text: "The right **keyboard** on phones, and free checks for email and URL."
    icon: "@"
  - title: "number / range"
    text: "Quantities with `min`, `max`, `step`; sliders for ratings."
    icon: "#"
  - title: "date / time"
    text: "Native date and time **pickers**."
    icon: "📅"
    color: teal
  - title: "file / color"
    text: "File chooser with `accept`; colour picker."
    icon: "⬆"
notes: |
  Open code/examples/02-input-types on your phone (use your laptop's IP address with Live Server, or show the device
  toolbar) and tap each field to show the different keyboards and pickers.
```

```slide
type: code
title: Input types and attributes
lang: html
file: input-types.html
steps:
  - caption: "**type** gives the right keyboard and checks; **autocomplete** lets browsers fill it in."
    highlight: "2,4"
    code: |
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="email" />
      <label for="qty">Quantity</label>
      <input id="qty" name="qty" type="number" min="1" max="10" value="1" />
  - caption: "**pattern** for a format; **inputmode** for a numeric keyboard on a text field."
    highlight: "6,8-9"
    code: |
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="email" />
      <label for="qty">Quantity</label>
      <input id="qty" name="qty" type="number" min="1" max="10" value="1" />
      <label for="mobile">Mobile</label>
      <input id="mobile" name="mobile" type="tel" pattern="01[0-9]{9}" />
      <label for="code">Verification code</label>
      <input id="code" name="code" type="text" inputmode="numeric"
             autocomplete="one-time-code" />
  - caption: "**datalist** suggests values; the user can still type their own."
    highlight: "7-12"
    code: |
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="email" />
      <label for="qty">Quantity</label>
      <input id="qty" name="qty" type="number" min="1" max="10" value="1" />
      <label for="mobile">Mobile</label>
      <input id="mobile" name="mobile" type="tel" pattern="01[0-9]{9}" />
      <label for="city">City</label>
      <input id="city" name="city" type="text" list="cities" />
      <datalist id="cities">
        <option value="Cairo"></option>
        <option value="Alexandria"></option>
      </datalist>
notes: |
  Explain the pattern 01[0-9]{9}: "01" then exactly nine digits. Regular expressions are covered properly in the
  JavaScript course; here students only need simple patterns.
```

```slide
type: compare
title: readonly vs disabled
left:
  label: readonly
  color: teal
  title: Can't edit, IS sent
  items:
    - "Value can be selected and copied"
    - "Receives focus"
    - "**Sent** with the form"
    - "e.g. an order number shown for reference"
right:
  label: disabled
  color: danger
  title: Can't edit, NOT sent
  items:
    - "Greyed out"
    - "Skipped by the keyboard"
    - "**Not sent** with the form"
    - "e.g. an option that isn't available yet"
notes: |
  This difference causes real bugs: a disabled field you expected the server to receive simply isn't sent.
```

::: ar
الـ type الصحيح يعطي المستخدم لوحة المفاتيح المناسبة على الموبايل، وأداة اختيار للتاريخ، وتحقق مجاني. افتح صفحة أنواع الإدخال على الموبايل ليرى الطلاب الفرق.
للأكواد والأرقام التي تشبه الأرقام (مثل كود التحقق) نستخدم `type="text"` مع `inputmode="numeric"`.
أهم الخصائص: `required` و`pattern` و`min/max` و`autocomplete`. ووضّح الفرق المهم: `readonly` يُرسل مع الـ form، و`disabled` لا يُرسل.
:::

```slide
type: section
title: Form Validation Techniques
subtitle: Catch mistakes before they're sent
```

## Form Validation Techniques

Validation checks that the data is complete and in the right format **before** it's sent, and tells the user how to
fix any problem.

### 1. Built-in validation (no JavaScript)

The attributes from the previous section are also **rules**: `required`, `type="email"`, `minlength`, `maxlength`,
`min`, `max`, `step` and `pattern`. When the user submits, the browser checks every field, stops the submit, focuses the
first invalid field and shows a message. Add a `title` to a field with a `pattern`: many browsers show it in the error
message.

### 2. Styling with CSS

CSS can style fields by their validity:

| Selector | Matches |
|---|---|
| `:invalid` / `:valid` | Fields that are invalid / valid right now (even before the user typed!) |
| `:user-invalid` / `:user-valid` | Only after the user has interacted with the field: better for showing errors |
| `:required`, `:optional` | Required / optional fields |

### 3. Custom messages: the Constraint Validation API

Browser messages differ between browsers and can't always be styled. With a little JavaScript you can use the same
rules but show your **own** messages:

- `novalidate` on the `<form>` turns off the browser's pop-ups (the rules still work).
- `field.validity` tells you *which* rule failed: `valueMissing`, `typeMismatch`, `tooShort`, `patternMismatch`,
  `rangeUnderflow`, `rangeOverflow`, `customError`…
- `field.setCustomValidity("message")` adds your own rule; `setCustomValidity("")` clears it.
- `form.checkValidity()` returns `true`/`false`; `form.reportValidity()` shows the browser's messages.

```js title=validation.js
// A custom rule: the two passwords must match
confirm.setCustomValidity(confirm.value !== password.value ? "The passwords don't match." : "");

// Which rule failed?
if (email.validity.valueMissing) showError(email, "Please enter your email.");
else if (email.validity.typeMismatch) showError(email, "Enter an email like name@example.com.");
```

`code/examples/03-validation` shows a complete sign-up form with custom messages shown under each field, linked with
`aria-describedby`, announced with `aria-live`, and focus moved to the first error.

### Good error messages

- Say **what's wrong and how to fix it**: "Enter 11 digits, starting with 01" beats "Invalid input".
- Show errors **next to the field**, in text, not only in red.
- Validate when the user **leaves** a field or submits, not on every keystroke.
- Keep what the user typed; never clear the form on an error.

::: warning
**Client-side validation is for the user's convenience, not for security.** Anyone can turn off JavaScript, edit the
HTML in DevTools, or send data to your server directly. The server must **always** check the data again. You'll do that
in the Node.js course.
:::

```slide
type: code
title: Built-in validation
lang: html
file: validation.html
steps:
  - caption: "**required** and **minlength**: the browser blocks the submit and explains why."
    highlight: "2"
    code: |
      <label for="name">Name</label>
      <input id="name" name="name" type="text" required minlength="2" />
  - caption: "**type**, **min**/**max** and **pattern** are rules too. `title` explains the pattern."
    highlight: "4,6,8-9"
    code: |
      <label for="name">Name</label>
      <input id="name" name="name" type="text" required minlength="2" />
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required />
      <label for="age">Age (16–99)</label>
      <input id="age" name="age" type="number" min="16" max="99" required />
      <label for="phone">Mobile</label>
      <input id="phone" name="phone" type="tel" required
             pattern="01[0-9]{9}" title="11 digits starting with 01" />
notes: |
  Submit the empty form in code/examples/03-validation, then fill it with wrong values. Point out that the browser
  focuses the first invalid field automatically.
```

```slide
type: code
title: Custom messages with JavaScript
lang: javascript
file: validation.js
steps:
  - caption: "`novalidate` turns off the pop-ups. **validity** says which rule failed."
    code: |
      // <form id="signup" novalidate>
      if (email.validity.valueMissing) {
        showError(email, "Please enter your email.");
      } else if (email.validity.typeMismatch) {
        showError(email, "Enter an email like name@example.com.");
      }
  - caption: "**setCustomValidity** adds your own rule. An empty string means valid."
    highlight: "8-10"
    code: |
      // <form id="signup" novalidate>
      if (email.validity.valueMissing) {
        showError(email, "Please enter your email.");
      } else if (email.validity.typeMismatch) {
        showError(email, "Enter an email like name@example.com.");
      }

      confirm.setCustomValidity(
        confirm.value !== password.value ? "The passwords don't match." : ""
      );
  - caption: "On submit: **checkValidity()**, then focus the first error."
    highlight: "12-15"
    code: |
      // <form id="signup" novalidate>
      if (email.validity.valueMissing) {
        showError(email, "Please enter your email.");
      } else if (email.validity.typeMismatch) {
        showError(email, "Enter an email like name@example.com.");
      }

      confirm.setCustomValidity(
        confirm.value !== password.value ? "The passwords don't match." : ""
      );

      form.addEventListener("submit", (event) => {
        if (!form.checkValidity()) event.preventDefault();
        form.querySelector(":invalid")?.focus();
      });
notes: |
  JavaScript is taught later; students only need to recognise the idea today. Show the working form in
  code/examples/03-validation (second form).
```

```slide
type: bullets
title: Good error messages
items:
  - "Say **what's wrong and how to fix it**"
  - "Show the error **next to the field**, in text, not only in red"
  - "Validate on **blur or submit**, not on every keystroke"
  - "**Keep** what the user typed"
  - "The **server must check again**: client checks are not security"
visual:
  callout: "\"Enter 11 digits, starting with 01\""
  caption: "beats \"Invalid input\""
  size: 28
notes: |
  The last point is critical: anyone can edit the HTML in DevTools and remove required. Demonstrate it: delete the
  required attribute in Elements and submit.
```

::: ar
التحقق (validation) يتأكد أن البيانات كاملة وبالشكل الصحيح قبل الإرسال. الطريقة الأولى مدمجة في HTML بدون JavaScript: `required` و`type` و`min/max` و`pattern`.
CSS يستطيع تلوين الحقول الخاطئة، والأفضل `:user-invalid` لأنه لا يظهر الخطأ قبل أن يتفاعل المستخدم.
بقليل من JavaScript نعرض رسائل خاصة بنا باستخدام `validity` و`setCustomValidity`.
نقطة أمان مهمة جدًا: التحقق في المتصفح للراحة فقط وليس للأمان. اعرض أمام الطلاب حذف `required` من DevTools ثم الإرسال. السيرفر يجب أن يتحقق دائمًا.
:::

```slide
type: section
title: Handling Form Submissions
subtitle: Where the data goes, and how it gets there
```

## Handling Form Submissions

### GET vs POST

| | `method="get"` | `method="post"` |
|---|---|---|
| Where the data goes | In the **URL**: `results.html?q=keyboard&sort=new` | In the **body** of the request |
| Visible | Yes: in the address bar, history and server logs | Not in the URL |
| Bookmarkable / shareable | Yes | No |
| Size | Limited (URLs have a maximum length) | Large data and files |
| Use for | Searches, filters: requests that **don't change anything** | Sign-ups, orders, messages, logins: anything that **changes data** or is private |

**Never** send passwords or personal data with GET. And always use **HTTPS**, so the data is encrypted on the way.

### What gets sent

Only controls that have a `name`, are not `disabled`, and (for checkboxes and radios) are checked. The default format is
`name=Sara&message=Hello` (spaces and special characters are encoded). To upload **files**, the form needs
`method="post"` and `enctype="multipart/form-data"`.

```html
<form action="/submit" method="post" enctype="multipart/form-data">
  <label for="photo">Photo of the problem</label>
  <input id="photo" name="photo" type="file" accept="image/*" />
  <button type="submit">Upload</button>
</form>
```

### Normal submission vs JavaScript

A **normal** submission loads a new page with the server's response. With JavaScript you can send the form in the
background and show a message without reloading:

```js title=submit.js
form.addEventListener("submit", async (event) => {
  event.preventDefault();                        // stop the page reload
  const response = await fetch(form.action, {
    method: "POST",
    body: new FormData(form),                    // collects every named field, files included
  });
  const data = await response.json();
  status.textContent = "Thanks! We received your message.";
});
```

`FormData` collects the fields exactly like a normal submission, including files. This is how React apps send forms,
later in the track.

### Where does the data go?

A form needs a **server** to receive it. The server checks the data again, saves it (database, email…) and sends a
response. You'll build servers in the Node.js course. For this session, `code/examples/04-submissions/server.js` is a
tiny server that shows you exactly what the browser sent:

```bash
cd code/examples/04-submissions
node server.js         # then open http://localhost:3000
```

After a successful POST, real sites usually **redirect** to a "thank you" page. Then refreshing the page doesn't send
the order twice.

```slide
type: compare
title: GET vs POST
left:
  label: GET
  color: accent
  title: Data in the URL
  items:
    - "`results.html?q=keyboard&sort=new`"
    - "Visible, bookmarkable, shareable"
    - "Limited size"
    - "**Searches and filters**: nothing changes"
right:
  label: POST
  color: teal
  title: Data in the body
  items:
    - "Not in the URL or history"
    - "Large data and **files**"
    - "**Sign-ups, orders, messages, logins**"
    - "Never send passwords with GET"
notes: |
  Run code/examples/04-submissions with node server.js. Submit the GET form and point at the address bar; submit the
  POST form and show the server's terminal output.
```

```slide
type: code
title: Sending a form with JavaScript
lang: javascript
file: submit.js
steps:
  - caption: "Stop the normal page reload with **preventDefault()**."
    code: |
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
      });
  - caption: "**FormData** collects every named field (files too); **fetch** sends it."
    highlight: "3-6"
    code: |
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
        });
      });
  - caption: "Show the result **without leaving the page**."
    highlight: "7-8"
    code: |
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
        });
        const data = await response.json();
        status.textContent = "Thanks! We received your message.";
      });
notes: |
  This is a preview of the JavaScript course; students should understand the flow, not memorise the code.
  React apps send forms exactly like this.
```

```slide
type: demo
title: See what the browser sends
steps:
  - "`node server.js` in `examples/04-submissions`"
  - "Submit the **GET** form: data appears in the URL"
  - "Submit the **POST** form: the server lists the fields"
  - "Upload a file: `multipart/form-data`"
  - "**fetch** form: no reload; check DevTools → Network → Payload"
terminal: |
  cd code/examples/04-submissions
  node server.js
  Forms server running: http://localhost:3000
  POST /submit [ [ 'name', 'Sara' ], [ 'message', 'Hello' ] ]
  POST /api/contact [ [ 'email', 'sara@example.com' ], ... ]
notes: |
  In DevTools → Network, click the POST request → Payload, to see the form data exactly as sent.
  Also try removing the name attribute from a field in DevTools and submitting: that field disappears from the data.
```

::: ar
GET يضع البيانات في الرابط (مناسب للبحث والفلاتر لأنها لا تغيّر شيئًا)، وPOST يضعها في جسم الطلب (للتسجيل والطلبات والرسائل وتسجيل الدخول). لا نرسل كلمات المرور أبدًا بـ GET، ونستخدم HTTPS دائمًا.
لرفع الملفات نحتاج `method="post"` و`enctype="multipart/form-data"`.
بـ JavaScript نرسل الـ form في الخلفية باستخدام `fetch` و`FormData` بدون إعادة تحميل الصفحة، وهذه نفس طريقة React لاحقًا.
في الديمو شغّل `node server.js` واعرض ما يصل للسيرفر، وافتح تبويب Network ثم Payload.
:::

```slide
type: section
title: "Integrating Multimedia: Audio and Video Elements"
subtitle: Native media, no plugins
```

## Integrating Multimedia: Audio and Video Elements

Before HTML5, playing video needed a browser plugin. Now `<video>` and `<audio>` are built in.

### Video

```html title=media.html
<video controls width="640" height="360" poster="media/product-tour-poster.jpg" preload="metadata">
  <source src="media/product-tour.webm" type="video/webm" />
  <source src="media/product-tour.mp4" type="video/mp4" />
  <track kind="captions" src="media/product-tour.en.vtt" srclang="en" label="English" default />
  <track kind="subtitles" src="media/product-tour.ar.vtt" srclang="ar" label="العربية" />
  <p>Your browser can't play this video. <a href="media/product-tour.mp4">Download it (MP4)</a>.</p>
</video>
```

- **Several `<source>`s**: the browser plays the first one it supports. WebM (VP9/AV1) is usually smaller; MP4 (H.264)
  plays almost everywhere.
- **`poster`**: the image shown before playing.
- **`<track>`**: captions or subtitles in **WebVTT** (`.vtt`) files. `kind="captions"` includes sounds for deaf
  viewers; `kind="subtitles"` is a translation. `default` turns one on.
- The content inside `<video>` is shown only by browsers that can't play video at all.

### Audio

```html
<audio controls preload="none">
  <source src="media/jingle.ogg" type="audio/ogg" />
  <source src="media/jingle.mp3" type="audio/mpeg" />
  <a href="media/jingle.mp3">Download the jingle (MP3)</a>
</audio>
```

### Attributes

| Attribute | What it does |
|---|---|
| `controls` | Shows the browser's play/pause, timeline, volume and fullscreen controls |
| `preload` | `none` (download nothing until play), `metadata` (only length and size), `auto` |
| `autoplay` | Starts automatically. Browsers only allow it if the media is also `muted` |
| `muted`, `loop` | Start silent; start again at the end |
| `playsinline` | On iPhones, play inside the page instead of going fullscreen |
| `width`, `height` | Reserve the space (like images) |

### WebVTT captions

```text title=product-tour.en.vtt
WEBVTT

00:00:00.000 --> 00:00:02.500
Welcome to ShopLite, tech gear for everyday work.

00:00:02.500 --> 00:00:05.000
Every product ships free in Egypt within 3 days.
```

A `.vtt` file is plain text: a header, then timed cues. Captions only load when the page is served over HTTP, so use
Live Server.

### Hosting video

Video files are big. For long videos, upload them to a video platform (YouTube, Vimeo) and embed them with the
`<iframe>` the platform gives you. It handles streaming at the right quality for each connection:

```html
<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
        title="ShopLite product tour" allowfullscreen></iframe>
```

Always give an `<iframe>` a `title`: screen readers announce it.

::: deprecated Flash and plugins → native audio and video
#### What it is
Before HTML5, browsers couldn't play video or audio by themselves. Sites used plugins, mostly **Adobe Flash**, embedded
with `<object>` and `<embed>` tags.

```html
<object type="application/x-shockwave-flash" data="player.swf" width="640" height="360">
  <param name="movie" value="player.swf" />
</object>
```

#### Why it's deprecated
Plugins were a constant source of security holes, drained phone batteries, crashed browsers, and never worked on iPhones.
Adobe ended support for Flash on 31 December 2020, and all major browsers have removed it.

#### What replaced it
The native `<video>` and `<audio>` elements, with captions through `<track>`, and JavaScript control through the media
API (next section).

```html
<video controls src="tour.mp4" width="640" height="360"></video>
```

#### Where you'll still see it
Very old websites and tutorials. `<object>` and `<embed>` still exist for embedding things like PDFs, but never for media.
:::

```slide
type: code
title: The video element
lang: html
file: media.html
steps:
  - caption: "**controls**, a **poster**, and the size reserved with width/height."
    highlight: "1"
    code: |
      <video controls width="640" height="360" poster="media/poster.jpg" preload="metadata">
      </video>
  - caption: "Several **sources**: the browser plays the first one it supports."
    highlight: "2-3"
    code: |
      <video controls width="640" height="360" poster="media/poster.jpg" preload="metadata">
        <source src="media/product-tour.webm" type="video/webm" />
        <source src="media/product-tour.mp4" type="video/mp4" />
      </video>
  - caption: "**track** adds captions and subtitles; the fallback is for browsers with no video."
    highlight: "4-6"
    code: |
      <video controls width="640" height="360" poster="media/poster.jpg" preload="metadata">
        <source src="media/product-tour.webm" type="video/webm" />
        <source src="media/product-tour.mp4" type="video/mp4" />
        <track kind="captions" src="media/tour.en.vtt" srclang="en" label="English" default />
        <track kind="subtitles" src="media/tour.ar.vtt" srclang="ar" label="العربية" />
        <p><a href="media/product-tour.mp4">Download the video</a></p>
      </video>
notes: |
  Play the video in code/examples/05-media with Live Server, and switch between English captions and Arabic subtitles
  using the CC button in the browser's controls.
```

```slide
type: code
title: Captions are plain text
lang: text
file: product-tour.en.vtt
steps:
  - caption: "A **WebVTT** file starts with `WEBVTT`, then timed **cues**."
    code: |
      WEBVTT

      00:00:00.000 --> 00:00:02.500
      Welcome to ShopLite, tech gear for everyday work.

      00:00:02.500 --> 00:00:05.000
      Every product ships free in Egypt within 3 days.
notes: |
  Students can write captions in any text editor. Many video tools can export .vtt files; some generate them
  automatically, but always check auto-generated captions.
```

```slide
type: cards
title: Media attributes
cards:
  - title: "controls"
    text: "The browser's play, timeline, volume and fullscreen buttons."
    icon: "▶"
  - title: "preload"
    text: "`none`, `metadata` or `auto`: how much to download early."
    icon: "⇣"
  - title: "autoplay + muted"
    text: "Browsers only autoplay **muted** media. Add `loop`, `playsinline`."
    icon: "↻"
    color: danger
  - title: "audio"
    text: "Same idea: `<audio controls>` with `.ogg` and `.mp3` sources."
    icon: "♪"
    color: teal
notes: |
  Autoplay with sound is blocked by browsers because users hate it. A muted, looping clip is allowed, but it should be
  short and not essential.
```

::: ar
قبل HTML5 كان الفيديو يحتاج plugin مثل Flash، والآن `<video>` و`<audio>` مدمجان في المتصفح.
اشرح: عدة `<source>` والمتصفح يشغّل أول واحد يدعمه، و`poster` للصورة قبل التشغيل، و`<track>` لملفات الترجمة WebVTT (captions للصم وضعاف السمع، وsubtitles للترجمة).
المتصفحات لا تسمح بالتشغيل التلقائي إلا إذا كان الصوت مكتومًا (`muted`). وللفيديوهات الطويلة الأفضل رفعها على يوتيوب وتضمينها بـ `<iframe>` مع `title`.
:::

```slide
type: section
title: Customizing Media Controls
subtitle: Your own player with the media API
```

## Customizing Media Controls

The built-in `controls` look different in every browser and can't be fully styled. To build your own player, leave
out `controls` and use the **media API** in JavaScript.

### Properties, methods and events

| | Name | What it does |
|---|---|---|
| Method | `play()`, `pause()` | Start and stop |
| Property | `paused` | `true` when paused |
| Property | `currentTime`, `duration` | Position and length, in seconds |
| Property | `volume` (0–1), `muted` | Sound |
| Property | `playbackRate` | Speed: `1` normal, `1.5` faster |
| Property | `textTracks[i].mode` | `"showing"` or `"hidden"`: captions on/off |
| Event | `play`, `pause` | Update the play button |
| Event | `timeupdate` | Fired while playing: update the progress bar and time |
| Event | `loadedmetadata` | The duration is known |
| Event | `ended` | Finished |

```js title=player.js
playButton.addEventListener("click", () => (video.paused ? video.play() : video.pause()));

video.addEventListener("timeupdate", () => {
  seek.value = (video.currentTime / video.duration) * 100;
  time.textContent = `${fmt(video.currentTime)} / ${fmt(video.duration)}`;
});

seek.addEventListener("input", () => {
  video.currentTime = (seek.value / 100) * video.duration;
});
```

### Make custom controls accessible

Custom controls must be **at least as accessible** as the browser's:

- Use real `<button>` elements and an `<input type="range">` for the seek bar and volume, so they work with the keyboard.
- Give icon-only buttons an `aria-label` ("Play", "Pause"), and **update it** when the state changes.
- Use `aria-pressed="true/false"` for toggle buttons such as Mute and Captions.
- Keep the captions button, and make sure the controls stay visible in fullscreen (put the whole player in fullscreen,
  not just the `<video>`).

The complete player is in `code/examples/06-custom-controls/index.html`: play/pause, seek bar, time, mute, volume,
speed, captions and fullscreen.

```slide
type: cards
title: The media API
cards:
  - title: Methods
    text: "`play()`, `pause()`"
    icon: "▶"
  - title: Properties
    text: "`paused`, `currentTime`, `duration`, `volume`, `muted`, `playbackRate`"
    icon: "⚙"
  - title: Events
    text: "`play`, `pause`, `timeupdate`, `loadedmetadata`, `ended`"
    icon: "⚡"
    color: teal
notes: |
  Open the Console on code/examples/05-media and try: const v = document.querySelector("video"); v.play();
  v.currentTime = 4; v.playbackRate = 1.5; v.pause();
```

```slide
type: code
title: A custom player
lang: javascript
file: player.js
steps:
  - caption: "A real **button** toggles play and pause."
    code: |
      playBtn.addEventListener("click", () => {
        if (video.paused) video.play();
        else video.pause();
      });
  - caption: "**timeupdate** moves the seek bar and updates the time."
    highlight: "6-9"
    code: |
      playBtn.addEventListener("click", () => {
        if (video.paused) video.play();
        else video.pause();
      });

      video.addEventListener("timeupdate", () => {
        seek.value = video.currentTime / video.duration * 100;
        time.textContent = fmt(video.currentTime);
      });
  - caption: "Dragging the **range** input seeks; the captions button flips the track's **mode**."
    highlight: "11-17"
    code: |
      playBtn.addEventListener("click", () => {
        if (video.paused) video.play();
        else video.pause();
      });

      video.addEventListener("timeupdate", () => {
        seek.value = video.currentTime / video.duration * 100;
        time.textContent = fmt(video.currentTime);
      });

      seek.addEventListener("input", () => {
        video.currentTime = seek.value / 100 * video.duration;
      });
      ccBtn.addEventListener("click", () => {
        const track = video.textTracks[0];
        track.mode = track.mode === "showing" ? "hidden" : "showing";
      });
notes: |
  Demo code/examples/06-custom-controls and use it with the keyboard only: Tab to each control, Enter/Space on
  buttons, arrow keys on the sliders.
```

```slide
type: bullets
title: Accessible custom controls
items:
  - "Real **`<button>`** and **`<input type=\"range\">`**: keyboard works for free"
  - "**aria-label** on icon buttons, updated with the state (Play ↔ Pause)"
  - "**aria-pressed** on toggles: Mute, Captions"
  - "Keep a **captions** button"
  - "**Fullscreen the whole player** so controls stay visible"
visual:
  code: |
    <button type="button" id="play"
            aria-label="Play">▶</button>
    <button type="button" id="mute"
            aria-pressed="false">Mute</button>
  lang: html
  file: controls.html
notes: |
  A custom player that only works with a mouse is worse than the browser's default player. If in doubt, use controls.
```

::: ar
أزرار التحكم الافتراضية تختلف بين المتصفحات ولا يمكن تنسيقها بالكامل، لذلك يمكننا بناء مشغّل خاص بنا باستخدام media API في JavaScript: `play()` و`pause()` و`currentTime` و`volume` وحدث `timeupdate`.
الأهم: يجب أن تكون الأزرار الخاصة accessible مثل الأصلية على الأقل: أزرار حقيقية، و`aria-label` يتغير مع الحالة، و`aria-pressed` لأزرار التبديل، وزر للترجمة.
جرّب المشغّل أمام الطلاب بالكيبورد فقط.
:::

```slide
type: section
title: Accessibility Considerations for Forms and Multimedia
subtitle: Forms and media everyone can use
```

## Accessibility Considerations for Forms and Multimedia

### Accessible forms checklist

1. **A visible label for every control**, linked with `for`/`id`. Not just a placeholder.
2. **Group related controls** with `<fieldset>` and `<legend>` (radio buttons, checkboxes, an address block).
3. **Mark required fields** in text, and tell users at the top of the form what the marker means. Use the `required`
   attribute so screen readers announce "required".
4. **Hints** (format examples, password rules) linked with `aria-describedby`, so they're read with the label.
5. **Errors** that say what's wrong and how to fix it, shown next to the field in text, linked with `aria-describedby`,
   with `aria-invalid="true"` on the field. Don't rely on red colour alone.
6. **Move focus** to the first error (or to an error summary at the top) after a failed submit.
7. **`autocomplete`** on personal fields (name, email, tel, address).
8. **Keyboard**: every control reachable and usable with Tab, Space, Enter and arrow keys, with a visible focus outline.
9. **Clear buttons**: "Place order", not "Submit". Avoid "Reset".
10. **Don't use time limits** that log users out mid-form, or warn them and let them extend the time.

```html title=accessible-form.html
<label for="mobile">Mobile <span aria-hidden="true">*</span></label>
<input id="mobile" name="mobile" type="tel" autocomplete="tel" required pattern="01[0-9]{9}"
       aria-describedby="mobile-hint mobile-error" aria-invalid="true" />
<p id="mobile-hint">11 digits, starting with 01.</p>
<p id="mobile-error">Error: the number is too short. Enter 11 digits, like 01012345678.</p>
```

### Accessible media checklist

1. **Captions** for every video with speech (`<track kind="captions">`). Captions also help everyone watching without
   sound, which is most social-media video.
2. A **transcript** for audio-only content (podcasts) and as an extra for video: deaf-blind users read it with a Braille
   display, and it's searchable.
3. **Audio description** (or a text description) for important information that is only shown visually.
4. **No autoplay with sound.** If anything moves for more than 5 seconds, users must be able to pause it.
5. **Keyboard-accessible controls**, with clear labels (previous section).
6. **No flashing** more than three times per second: it can trigger seizures.
7. A `title` on every `<iframe>` (embedded videos and maps).

```slide
type: bullets
title: Accessible forms
items:
  - "**Visible label** for every control; **fieldset + legend** for groups"
  - "**Required** in text + the `required` attribute"
  - "**Hints and errors** linked with `aria-describedby`; `aria-invalid`"
  - "Errors say **how to fix** it; focus moves to the first error"
  - "**autocomplete** on personal fields; full **keyboard** support"
visual:
  code: |
    <input id="mobile" type="tel"
      required aria-invalid="true"
      aria-describedby="hint err" />
    <p id="hint">Starts with 01.</p>
    <p id="err">Enter 11 digits.</p>
  lang: html
  file: accessible-form.html
notes: |
  Use a screen reader on code/examples/07-accessibility if you can: tab to the mobile field and the hint and the error
  are read together with the label.
```

```slide
type: cards
title: Accessible media
cards:
  - title: Captions
    text: "For every video with speech. They help everyone watching muted."
    icon: "CC"
  - title: Transcript
    text: "For audio; an extra for video. Searchable, works with Braille."
    icon: "¶"
    color: teal
  - title: No autoplay
    text: "No sound autoplay; anything moving can be paused."
    icon: "⏸"
    color: danger
  - title: Keyboard
    text: "All controls usable without a mouse, clearly labelled."
    icon: "⌨"
notes: |
  Mention the flashing rule too (no more than 3 flashes per second) and titles on iframes.
```

::: mistakes
- Using `placeholder` instead of a label.
- Radio buttons with different `name`s, so users can select several.
- Fields without `name`, so their data is never sent.
- Showing errors only by turning the border red.
- Autoplaying video with sound, or a video without captions.
- Trusting client-side validation for security.
:::

::: ar
قائمة الـ forms: label ظاهر لكل حقل، وfieldset للمجموعات، وتوضيح الحقول الإجبارية نصيًا، والتلميحات والأخطاء مربوطة بـ `aria-describedby`، ورسائل خطأ تشرح الحل، ونقل التركيز لأول خطأ، و`autocomplete`، ودعم كامل للكيبورد.
قائمة الوسائط: ترجمة لكل فيديو فيه كلام (تفيد أيضًا من يشاهد بدون صوت)، ونص مكتوب (transcript) للصوت، وعدم التشغيل التلقائي بالصوت، وأزرار تعمل بالكيبورد، وعدم وجود وميض سريع.
:::

```slide
type: section
title: "Practical Lab: Building a Form with Multimedia Integration"
subtitle: "ShopLite Tech Day: video, registration, audio"
```

## Practical Lab: Building a Form with Multimedia Integration

Students build the registration page for **ShopLite Tech Day**: an invitation video with captions, a transcript, a full
registration form, and an audio player. The page sends the form with `fetch` to the local server, which prints every
field.

- Starter: `code/tasks/lab-event-registration/` (four TODOs in `index.html`; the script is provided)
- Solution: `code/solutions/lab-event-registration/`
- Run: `node server.js`, then open `http://localhost:3000`

```slide
type: lab
title: "Lab: Tech Day registration page"
goal: Combine a captioned video, a validated registration form and an audio player in one page.
tasks:
  - "`node server.js` in `code/tasks/lab-event-registration`"
  - "**TODO 1–2:** video with poster, 2 sources, EN captions + AR subtitles, fallback, transcript"
  - "**TODO 3:** registration form: right types, autocomplete, required, pattern, min/max"
  - "Radio buttons and checkboxes in fieldsets; a hint with `aria-describedby`"
  - "**TODO 4:** audio player with two sources and a fallback link"
starter: code/tasks/lab-event-registration/
done:
  - "Empty submit shows the first error"
  - "Valid submit shows \"You're registered\""
  - "Keyboard only; no validator errors"
notes: |
  The fetch script is provided. Check that students' form has id="register-form" or the script won't find it.
  Solution: code/solutions/lab-event-registration/index.html.
```

::: lab Practical lab: Tech Day registration page
**What to check while walking around:**
- Every control has a `name` (otherwise the server doesn't receive it) and a linked `<label>`.
- Radio buttons share `name="ticket"` and at least one has `required`.
- The mobile field has `type="tel"`, `pattern`, a `title` and a hint linked with `aria-describedby`.
- Captions load (needs `http://localhost:3000`, not `file://`).
- After a valid submit, the terminal running `server.js` lists every field.

**Extension for fast students:** add a custom message with `setCustomValidity` when the number of guests is more than 0
but the "question" box is empty, or build custom controls for the video.
:::

::: solution
```html title=index.html (form excerpt)
<form id="register-form" action="/api/register" method="post">
  <label for="fullname">Full name</label>
  <input id="fullname" name="fullname" type="text" autocomplete="name" required minlength="3" />

  <label for="mobile">Mobile</label>
  <input id="mobile" name="mobile" type="tel" autocomplete="tel" required pattern="01[0-9]{9}"
         title="11 digits starting with 01" aria-describedby="mobile-hint" />
  <p id="mobile-hint" class="hint">11 digits, starting with 01. Example: 01012345678.</p>

  <fieldset>
    <legend>Ticket type</legend>
    <input id="t-standard" type="radio" name="ticket" value="standard" required />
    <label for="t-standard">Standard</label>
    <input id="t-student" type="radio" name="ticket" value="student" />
    <label for="t-student">Student (bring your student ID)</label>
  </fieldset>

  <label for="guests">Number of guests (0–3)</label>
  <input id="guests" name="guests" type="number" min="0" max="3" value="0" required />

  <input id="rules" type="checkbox" name="rules" value="agreed" required />
  <label for="rules">I agree to the <a href="#">event rules</a></label>

  <button type="submit">Register for Tech Day</button>
</form>
```
:::

::: ar
في اللاب يبني الطلاب صفحة تسجيل لفعالية ShopLite Tech Day: فيديو بترجمة إنجليزية وعربية ونص مكتوب، ونموذج تسجيل كامل بالتحقق، ومشغّل صوت. السكريبت الذي يرسل النموذج جاهز.
أثناء المرور تأكد من: وجود `name` لكل حقل، وأزرار الراديو بنفس الاسم، وحقل الموبايل بـ `pattern` وتلميح مربوط، وأن الترجمة تعمل عبر `http://localhost:3000` وليس `file://`.
للطلاب السريعين: رسالة خاصة بـ `setCustomValidity` أو أزرار تحكم خاصة للفيديو.
:::

```slide
type: quiz
question: "A form has a field `<input id=\"city\" type=\"text\">` with a label. The server never receives the city. Why?"
options:
  - "Text fields are only sent with POST"
  - "It has no `name` attribute"
  - "It needs `required`"
  - "The label is missing `name`"
answer: 1
explain: "Only controls with a name are sent. The name is the key the value is sent under."
```

```slide
type: quiz
question: "Which form should use `method=\"get\"`?"
options:
  - "A login form"
  - "A checkout form with an address"
  - "A product search box"
  - "A file upload"
answer: 2
explain: "GET is for requests that don't change anything, like searches. The URL can be bookmarked and shared."
```

```slide
type: recap
items:
  - "Forms: name on every control, labels with for/id, fieldset + legend"
  - "The right input type = right keyboard, picker and free validation"
  - "Validate with attributes; custom messages with the Constraint Validation API"
  - "GET for searches, POST for changes; fetch + FormData without reloads"
  - "video/audio: several sources, poster, captions with track"
  - "Custom controls and every form must work with keyboard and screen readers"
notes: |
  Remind students the server must always validate again. Then introduce the assignment.
```

## Assignment

Students build a **customer feedback survey** for ShopLite. Full brief and grading:
`code/assignments/feedback-survey/README.md`.

1. An intro video (with captions) or audio message (with a transcript).
2. At least eight questions using at least seven different input types or controls.
3. Labels, fieldsets, legends and hints linked with `aria-describedby`.
4. Built-in validation on five fields and one custom message with `setCustomValidity`.
5. Submit with `fetch` to the forms server (`/api/survey`) and show a thank-you message.
6. No validator errors; keyboard-friendly.

::: discussion
1. Why isn't a placeholder a good replacement for a label?
2. A login form uses `method="get"`. What could go wrong?
3. When would you build custom media controls, and when would you keep the browser's?
:::

::: quiz
1. Which attribute links a `<label>` to its control, and what does the control need?
2. Name four HTML5 input types and when to use each.
3. What is the difference between `readonly` and `disabled`?
4. Why is client-side validation not enough?
5. What does `enctype="multipart/form-data"` do?
6. What is the difference between captions and subtitles?
:::

::: answers
1. `for` on the label, matching the control's `id`.
2. Any four, e.g. `email` (email address), `tel` (phone, number keypad), `date` (date picker), `number` (quantities),
   `range` (ratings), `file` (uploads), `color`, `url`, `search`, `password`.
3. Both can't be edited; `readonly` values are sent with the form, `disabled` values are not (and disabled fields are skipped by the keyboard).
4. Users can turn it off or edit the page, or send data straight to the server; the server must validate again.
5. Sends the form in the format needed to upload files (used with `method="post"`).
6. Captions include speech **and** important sounds, for deaf and hard-of-hearing viewers; subtitles are a translation of the speech.
:::
