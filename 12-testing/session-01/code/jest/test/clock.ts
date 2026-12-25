// Used by npm run task: GRADER_NOW pretends "now" is another moment, to find tests that only pass on some days.
import { jest } from "@jest/globals";

if (process.env.GRADER_NOW) {
  // Only Date is faked: timers keep running normally
  jest.useFakeTimers({ now: new Date(process.env.GRADER_NOW), doNotFake: ["nextTick", "setImmediate", "setTimeout", "setInterval", "clearTimeout", "clearInterval", "clearImmediate", "queueMicrotask", "hrtime", "performance"] });
}
