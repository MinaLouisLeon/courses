// Used by npm run task: GRADER_NOW pretends "now" is another moment, to find tests that only pass on some days.
import { vi } from "vitest";

if (process.env.GRADER_NOW) {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(process.env.GRADER_NOW));
}
