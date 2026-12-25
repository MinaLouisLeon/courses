// 02 · The event loop: in what order do these lines print?  node examples/02-event-loop.ts
// Guess first, then run it. The numbers show the order the code was written in.
import { readFile } from "node:fs";
import { setImmediate as nextCheck } from "node:timers";

console.log("1. synchronous code runs first, top to bottom");

setTimeout(() => console.log("2. setTimeout 0: timers phase"), 0);

nextCheck(() => console.log("3. setImmediate: check phase, right after I/O"));

readFile(new URL(import.meta.url), () => {
  console.log("4. readFile finished: its callback runs in the poll phase");
  setTimeout(() => console.log("5. a timer set inside an I/O callback"), 0);
  nextCheck(() => console.log("6. setImmediate inside an I/O callback: always before that timer"));
});

Promise.resolve().then(() => console.log("7. promise .then: a microtask, as soon as the stack is empty"));

process.nextTick(() => console.log("8. process.nextTick: its own queue, emptied between callbacks"));

queueMicrotask(() => console.log("9. queueMicrotask: same queue as promises"));

console.log("10. still synchronous: the loop hasn't started yet");

// Output with Node.js 22–26:
//  1, 10        synchronous code
//  7, 9, 8      microtasks, then the nextTick queue. Surprised? This file is an ES module, and an ES module's code
//               already runs inside a promise job, so the microtask queue is drained first. In a CommonJS file
//               (.cjs) or inside an ordinary callback, nextTick runs first: 8, 7, 9.
//  3, 2         check and timers: their order here is NOT guaranteed (a 0 ms timer may or may not be due yet)
//  4            poll: the file read finished
//  6, 5         inside an I/O callback, setImmediate always runs before a 0 ms timer
// The lesson: don't write code that depends on these orderings, except "synchronous code first, then microtasks".
