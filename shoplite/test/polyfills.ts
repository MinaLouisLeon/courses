// jsdom has no setImmediate, but MSW's request interceptors use it: give the fake browser Node's.
import { clearImmediate, setImmediate } from "node:timers";

Object.assign(globalThis, { setImmediate, clearImmediate });

// jsdom doesn't scroll (React Router's <ScrollRestoration> calls scrollTo after each navigation)
window.scrollTo = () => {};
