// ESLint flat config for the course code (JavaScript course onwards).
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["**/node_modules/**", "**/dist/**", "**/vendor/**", "_shared/**", "**/*.min.js"] },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: ["error", "always"],
    },
  },
  {
    // Session 1 shows "declared but not yet assigned" on purpose
    files: ["05-javascript/session-01/**/*.js"],
    rules: { "no-unassigned-vars": "off" },
  },
  {
    // Task and homework starters have TODO stubs whose parameters aren't used yet
    files: ["05-javascript/**/code/tasks/**/*.js", "05-javascript/**/code/assignments/**/*.js", "05-javascript/project/starter/**/*.js"],
    ignores: ["**/*.test.js"],
    rules: { "no-unused-vars": "off" },
  },
  {
    // Deliberately old-style examples shown in "Deprecated → Modern" boxes, and files that
    // demonstrate language quirks or contain bugs for students to find
    files: ["**/*.legacy.js", "**/legacy/**/*.js", "**/predict.js", "**/06-type-conversion/*.js", "**/tasks/**/fix-*.js"],
    rules: {
      "no-var": "off", "prefer-const": "off", eqeqeq: "off", "no-unused-vars": "off", "no-redeclare": "off",
      "no-constant-condition": "off", "no-constant-binary-expression": "off", "no-useless-assignment": "off",
      "use-isnan": "off",
    },
  },
];
