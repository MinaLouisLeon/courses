// Lifecycle: mounting, updating, unmounting. Class methods on the left, the hook version on the right.
import { Component, useEffect, useState } from "react";

// Every lifecycle method in order, logging to the page
export class LifecycleLogger extends Component {
  state = { clicks: 0 };

  constructor(props) {
    super(props);
    props.log("constructor");
  }
  static getDerivedStateFromProps(_props, _state) {
    return null; // rarely needed: derive state from props before every render
  }
  componentDidMount() {
    this.props.log("componentDidMount: the DOM exists; start timers, fetch, subscribe");
  }
  shouldComponentUpdate(nextProps, nextState) {
    const changed = nextState.clicks !== this.state.clicks;
    if (changed) this.props.log("shouldComponentUpdate → true"); // only log real updates (logging re-renders the parent)
    return changed;
  }
  getSnapshotBeforeUpdate() {
    return window.scrollY; // read the DOM just before it changes
  }
  componentDidUpdate(prevProps, prevState, snapshot) {
    this.props.log(`componentDidUpdate: clicks ${prevState.clicks} → ${this.state.clicks} (scrollY was ${snapshot})`);
  }
  componentWillUnmount() {
    this.props.log("componentWillUnmount: clean up timers and subscriptions");
  }
  render() {
    return <button type="button" onClick={() => this.setState((s) => ({ clicks: s.clicks + 1 }))}>Clicks: {this.state.clicks}</button>;
  }
}

// A clock as a class: start in componentDidMount, stop in componentWillUnmount
export class ClassClock extends Component {
  state = { now: new Date() };
  componentDidMount() {
    this.timer = setInterval(this.tick, 1000);
  }
  tick = () => this.setState({ now: new Date() });
  componentWillUnmount() {
    clearInterval(this.timer);
  }
  render() {
    return <p>Class clock: {this.state.now.toLocaleTimeString("en-EG")}</p>;
  }
}

// The same clock with useEffect: the setup and its cleanup live together
export function HookClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer); // cleanup = componentWillUnmount (and before the effect runs again)
  }, []); // [] = run after the first render only = componentDidMount
  return <p>Hook clock: {now.toLocaleTimeString("en-EG")}</p>;
}

// Error boundaries catch errors thrown while rendering their children. Still class-only in React 19.
export class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("Caught by ErrorBoundary:", error, info.componentStack);
  }
  render() {
    if (this.state.error) {
      return (
        <div role="alert" className="card">
          <p className="error">Something went wrong: {this.state.error.message}</p>
          <button type="button" onClick={() => this.setState({ error: null })}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function Buggy() {
  const [broken, setBroken] = useState(false);
  if (broken) throw new Error("The product card crashed");
  return <button type="button" onClick={() => setBroken(true)}>Break this component</button>;
}
