# Course 08: React

Eleven sessions on React 19, from components to a deployed app. Sessions 1–2 are in JavaScript; from Session 3 every
example, task and lab is in **TypeScript**. Projects use **Vite**, **React Router** (data router), **Redux Toolkit** and
**RTK Query**, and tests run in **both Vitest and Jest** from the same files, with React Testing Library and Mock
Service Worker. Every task checks itself with tests (`npm run task <folder>`). The course project is milestone 6 of
**ShopLite**: the whole shop rebuilt as a single-page app.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | React Basics | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Lists, Forms, Refs and Portals | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| 3 | React Router | `session-03/instructor-guide.pdf` | `session-03/slides.pptx` | `session-03/code/` |
| 4 | Redux | `session-04/instructor-guide.pdf` | `session-04/slides.pptx` | `session-04/code/` |
| 5 | Testing React | `session-05/instructor-guide.pdf` | `session-05/slides.pptx` | `session-05/code/` |
| 6 | React Hooks | `session-06/instructor-guide.pdf` | `session-06/slides.pptx` | `session-06/code/` |
| 7 | Performance Optimization | `session-07/instructor-guide.pdf` | `session-07/slides.pptx` | `session-07/code/` |
| 8 | React Context API | `session-08/instructor-guide.pdf` | `session-08/slides.pptx` | `session-08/code/` |
| 9 | Building a React App | `session-09/instructor-guide.pdf` | `session-09/slides.pptx` | `session-09/code/` |
| 10 | Advanced Topics | `session-10/instructor-guide.pdf` | `session-10/slides.pptx` | `session-10/code/` |
| 11 | Case Studies and Best Practices | `session-11/instructor-guide.pdf` | `session-11/slides.pptx` | `session-11/code/` |
| — | Course project: ShopLite milestone 6 | `project/README.md` | — | `project/starter/`; the milestone 6 reference is `project/reference-m6-react.zip` (`../shoplite/` has moved on to milestone 7) |

Each session's source is `content.md`. Rebuild the PDFs and decks after editing:

```bash
npm run build -- 08-react
```

## Session subjects

1 components, JSX, props, state, lifecycle and rendering · 2 conditional rendering, keys, controlled forms, refs,
higher-order components and portals · 3 pages, links and URLs in a single-page app · 4 one store for the whole app,
thunks and sagas, Redux Toolkit and RTK Query · 5 unit and integration tests with React Testing Library, MSW and a
modern runner · 6 state, effects, context, reducers and custom hooks · 7 measuring, rendering less, memoizing and
loading only what's needed · 8 sharing values across the tree, and app state with context and reducers · 9 from a plan
to a deployed app, with ShopLite Admin · 10 React Native, server-side rendering, static generation and deploying each ·
11 how real teams build React apps, review and refactor code, include everyone, and keep up

## Deprecated → Modern boxes

Create React App → Vite · `defaultProps`/`propTypes` → default parameters and TypeScript · legacy lifecycles →
`useEffect` · `ReactDOM.render` → `createRoot` · `forwardRef` and string refs → `ref` as a prop · mixins and HOCs →
hooks · React Router v5 → `react-router` with data routers · `react-loadable` → `React.lazy` · `createStore` and
`connect()` → Redux Toolkit and hooks · Enzyme and `react-test-renderer` → React Testing Library · hand-mocked `fetch`
and MSW 1 → MSW `http` handlers · legacy context → `useContext` and `use` · `PureComponent` → `memo` and React
Compiler · lazy-loading libraries → `loading="lazy"` · `<Context.Provider>` → `<Context value>` · `REACT_APP_` →
`VITE_` · `axios` everywhere → one `fetch` client · `ReactDOM.hydrate` → `hydrateRoot` · Gatsby's data layer →
loaders with `prerender` · FTP deploys → CI/CD · big-bang rewrites → incremental refactoring · `div` buttons and
focus-trap libraries → native elements and `<dialog>` · `useFormState` → `useActionState`

## Requirements

Node.js 22 or newer, VS Code, a current Chrome or Edge with React DevTools and Redux DevTools, and (Session 10) Expo Go
on a phone.
