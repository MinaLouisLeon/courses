---
track: React Track
course: React
courseShort: React
courseNo: "08"
session: 1
title: React Fundamentals
subtitle: "Phase 0 style sample: every slide type and every guide box"
glyph: "</>"
version: "0.1 (style sample)"
objectives:
  - Explain what React is and why components matter
  - Write JSX and know how it differs from HTML
  - Build a function component that takes **props**
prerequisites:
  - JavaScript fundamentals (functions, arrays, objects)
  - Basic HTML and CSS
outline:
  - Introduction to React and its core concepts
  - JSX syntax
  - "Components: functional and class components"
flow:
  - Warm-up question
  - Concepts
  - Live demo
  - Lab
  - Quiz and recap
titleNotes: |
  Welcome the group. Ask who has used React before and what they built.
agendaNotes: |
  Walk through the agenda quickly. Mention that the lab at the end builds the first piece of ShopLite in React.
---

# React Fundamentals

This sample shows how a session reads in the instructor guide. Each topic is an `##` section.
**Slide** boxes show what is on screen and what to say, and the yellow boxes hold Arabic notes.

```slide
type: section
title: What is React?
subtitle: A library for building user interfaces from components
notes: |
  Set the scene. React is a UI library, not a full framework.
```

## Introduction to React and its core concepts

React is a JavaScript library for building user interfaces. You describe *what* the UI should look like
for a given state, and React updates the browser DOM to match. There are three core ideas:

1. **Components**: the UI is split into small, reusable pieces.
2. **Declarative rendering**: you describe the result, not the steps to get there.
3. **One-way data flow**: data moves down from parent to child through props.

```slide
type: bullets
title: Why React?
lead: React lets you describe your UI as a function of state.
items:
  - "**Components**: build the UI from small, reusable pieces"
  - "**Declarative**: describe *what* to show, React handles *how*"
  - "**One-way data flow**: data moves down through props"
  - "**Huge ecosystem**: routing, state, testing, React Native"
visual:
  callout: "UI = f(state)"
  caption: Same state in, same UI out
  mono: true
  size: 40
notes: |
  Stress the formula UI = f(state). Everything else in the course builds on it.
  Ask: "What happens to the page when the state changes?"
```

::: ar
ابدأ بسؤال الطلاب: ماذا يحدث للصفحة عندما تتغير البيانات؟ ثم اشرح أن React يعيد رسم الواجهة تلقائيًا.
ركّز على فكرة أن الواجهة = دالة في الحالة `UI = f(state)`، لأن كل ما سيأتي في الكورس مبني عليها.
:::

```slide
type: cards
title: Three core ideas
cards:
  - title: Components
    text: Small, reusable functions that return UI. A page is a tree of components.
    icon: "{ }"
  - title: Declarative
    text: Describe the result for each state. React works out the DOM changes.
    icon: "="
  - title: One-way data
    text: Parents pass data to children through `props`. Children never change their props.
    icon: "↓"
    color: teal
notes: |
  Reveal one card per click. Give a real-life analogy for each one, like LEGO bricks for components.
```

```slide
type: diagram
title: How React updates the page
steps:
  - caption: Your component returns JSX that describes the UI.
    nodes:
      - { id: comp, label: "Component", x: 0.4, y: 1.6, style: accent }
    edges: []
  - caption: React keeps a lightweight copy of the UI, the virtual DOM.
    nodes:
      - { id: comp, label: "Component", x: 0.4, y: 1.6, style: accent }
      - { id: vdom, label: "Virtual DOM", x: 4.6, y: 1.6, style: ink }
    edges:
      - [comp, vdom, "render()"]
  - caption: Only the parts that changed are written to the real DOM.
    nodes:
      - { id: comp, label: "Component", x: 0.4, y: 0.4, style: accent }
      - { id: state, label: "State changes", x: 0.4, y: 2.9, style: outline }
      - { id: vdom, label: "Virtual DOM", x: 4.6, y: 1.6, style: ink }
      - { id: dom, label: "Browser DOM", x: 8.8, y: 1.6, style: teal }
    edges:
      - [state, comp, "re-render"]
      - [comp, vdom, "render()"]
      - [vdom, dom, "diff + patch"]
notes: |
  Click through slowly. Morph builds the picture one step at a time.
```

```slide
type: section
title: JSX
subtitle: HTML-like syntax inside JavaScript
```

## JSX syntax

JSX looks like HTML but it is JavaScript. Every JSX tag compiles to a call that creates a React element.

```jsx title=Greeting.jsx
const name = "Mina";
const element = <h1 className="title">Hello, {name}!</h1>;
```

There are a few rules students must learn early:

| Rule | HTML | JSX |
|---|---|---|
| CSS classes | `class="..."` | `className="..."` |
| Embedding values | not possible | `{expression}` |
| One root element | not required | wrap siblings in `<>...</>` |
| Self-closing tags | `<img>` | `<img />` |

```slide
type: code
title: Your first JSX
lang: jsx
file: App.jsx
steps:
  - caption: "A component is just a **function** that returns JSX."
    code: |
      function App() {
        return <h1>Hello, React!</h1>;
      }
  - caption: "Use `{ }` to put any JavaScript **expression** inside JSX."
    highlight: "2"
    code: |
      function App() {
        const name = "Mina";
        return <h1>Hello, {name}!</h1>;
      }
  - caption: "Use `className` instead of `class`, and wrap siblings in a **fragment** `<>...</>`."
    highlight: "4-7"
    code: |
      function App() {
        const name = "Mina";
        return (
          <>
            <h1 className="title">Hello, {name}!</h1>
            <p>Welcome to the React track.</p>
          </>
        );
      }
notes: |
  Type each step live in the editor as you go. The slides morph the code so students can see exactly what changed.
```

::: mistakes
- Writing `class` instead of `className`. React warns in the console.
- Returning two sibling elements without a wrapper. Fix it with a fragment `<>...</>`.
- Writing statements such as `if` inside `{ }`. Only **expressions** are allowed there.
:::

::: ar
أكثر خطأ شائع هنا هو استخدام `class` بدل `className`. اطلب من الطلاب فتح الـ Console ليروا التحذير بأنفسهم.
:::

```slide
type: quiz
question: "Which line is **valid** JSX?"
options:
  - "`<div class=\"box\"></div>`"
  - "`<img src={url}>`"
  - "`<div className=\"box\">{user.name}</div>`"
  - "`<p>{if (ok) 'yes'}</p>`"
answer: 2
explain: "JSX uses `className`, requires self-closing `<img />`, and only allows **expressions** inside `{ }`."
notes: |
  Give the group about 20 seconds, then click to reveal the answer and the explanation.
```

```slide
type: section
title: Components
subtitle: Function components and the legacy class components
```

## Components: functional and class components

Components are the building blocks of every React app. Modern React uses **function components**.
You will still find **class components** in older codebases, so students should be able to read them.

```slide
type: compare
title: Class vs function components
left:
  label: Legacy
  title: Class component
  file: Welcome.jsx
  code: |
    class Welcome extends React.Component {
      render() {
        return <h1>Hi, {this.props.name}</h1>;
      }
    }
right:
  label: Modern
  title: Function component
  file: Welcome.jsx
  code: |
    function Welcome({ name }) {
      return <h1>Hi, {name}</h1>;
    }
notes: |
  Show the legacy version first, then the modern one. Both render the same thing.
```

::: deprecated Class components → Function components with hooks
#### What it is
Components written as ES6 classes that extend `React.Component`. They use `this.state`, `this.setState` and
lifecycle methods such as `componentDidMount`.

#### Why it's deprecated
Since React 16.8 (2019), hooks give function components state and side effects. Class components need more code
and `this` binding, and logic is hard to reuse between them. The React docs now teach function components only.

#### What replaced it
Function components with hooks: `useState` for state and `useEffect` for side effects.

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

#### Where you'll still see it
Older codebases, some libraries, error boundaries (which still need a class), and job interviews.
:::

```slide
type: demo
title: Create a React app with Vite
steps:
  - "Run the create command and choose **React + JavaScript**"
  - "Install the dependencies"
  - "Start the dev server and open the URL"
  - "Edit `App.jsx` and watch the page update instantly"
terminal: |
  npm create vite@latest my-app -- --template react
  cd my-app
  npm install
  npm run dev
notes: |
  Run every command live. While it installs, explain why Vite replaced Create React App (see the deprecated box).
```

::: demo Create a React app with Vite
1. Open a terminal in an empty folder.
2. Run `npm create vite@latest my-app -- --template react`.
3. `cd my-app`, then `npm install`, then `npm run dev`.
4. Open the printed URL, change the text in `App.jsx` and save. The browser updates without a reload.
:::

```slide
type: lab
title: Build a profile card
goal: Create a `ProfileCard` component and render it three times with different props.
tasks:
  - "Create `ProfileCard.jsx` that takes `name`, `role` and `avatar` props"
  - "Render the avatar, the name in an `<h2>` and the role in a `<p>`"
  - "Use it three times in `App.jsx` with different data"
  - "**Bonus:** add a `highlight` prop that adds a CSS class"
starter: code/tasks/01-profile-card/
done:
  - "Three cards appear on the page"
  - "No warnings in the console"
  - "Each card shows different data"
notes: |
  Give students time to work. Walk around and check that they pass props instead of hard-coding the values.
```

::: lab Build a profile card
Create a `ProfileCard` component that takes `name`, `role` and `avatar` props, then render it three times.
The starter is in `code/tasks/01-profile-card/` and the solution is in `code/solutions/01-profile-card/`.
:::

::: solution
```jsx title=ProfileCard.jsx
export default function ProfileCard({ name, role, avatar, highlight = false }) {
  return (
    <article className={highlight ? "card card--highlight" : "card"}>
      <img src={avatar} alt={`${name} avatar`} />
      <h2>{name}</h2>
      <p>{role}</p>
    </article>
  );
}
```
:::

```slide
type: statement
text: "Components take **props** in and return **UI** out."
sub: That's the whole mental model for today.
big: "f(x)"
mono: true
```

```slide
type: recap
items:
  - React builds UIs from small, reusable components
  - "JSX is JavaScript: `className`, `{expressions}`, one root element"
  - Function components are the modern way; class components are legacy
  - Props pass data down from parent to child
notes: |
  Ask each student to say one thing they learned today before you click through the points.
```

::: discussion
1. Why does React use one-way data flow instead of two-way binding?
2. When would you still write a class component today?
:::
