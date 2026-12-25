# Task 03: class components and lifecycle methods

In `classes.jsx`, write two **class** components:

1. `Countdown`: a flash-sale timer using `componentDidMount`, `componentDidUpdate` and `componentWillUnmount`.
2. `ErrorBoundary`: catches errors in its children with `getDerivedStateFromError` and `componentDidCatch`.

```bash
npm run task tasks/03-class-lifecycle     # 8 tests
```

The tests use **fake timers**, which can move time forward by several seconds at once. If your countdown only goes
down by one when the test jumps 4 seconds, use the updater form of `setState`. Solution: `solutions/03-class-lifecycle/`.
