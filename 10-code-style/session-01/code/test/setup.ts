// Runs before every test file (vite.config.ts → test.setupFiles).
import "@testing-library/jest-dom/vitest"; // toBeInTheDocument(), toHaveValue()…
import { cleanup } from "@testing-library/react";

afterEach(() => cleanup());
