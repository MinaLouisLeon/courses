// ESLint 10 flat config: one array, applied top to bottom; later entries win.
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import prettier from "eslint-config-prettier";
import globals from "globals";

export default tseslint.config(
  {
    ignores: [
      "dist/**",
      "coverage/**",
      "examples/01-style/messy.tsx",
      "examples/01-style/lint-findings.tsx",
    ],
  },

  // 1. Correctness: JavaScript's and TypeScript's recommended rules, with type information
  js.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      // typescript-eslint asks TypeScript (6, aliased as "typescript" in package.json) about types
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },

  // 2. React: the Rules of Hooks and the React Compiler's rules (set-state-in-effect, purity, refs…)
  reactHooks.configs.flat["recommended-latest"],
  reactRefresh.configs.vite,

  // 3. The team's own choices
  {
    rules: {
      eqeqeq: ["error", "always"],
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "prefer-const": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/naming-convention": [
        "error",
        { selector: "typeLike", format: ["PascalCase"] },
        {
          selector: "variable",
          modifiers: ["const", "global"],
          format: ["camelCase", "PascalCase", "UPPER_CASE"],
        },
      ],
    },
  },

  // 4. Tests and config files: looser where it helps
  {
    files: ["**/*.test.{ts,tsx}", "test/**"],
    rules: {
      "@typescript-eslint/no-non-null-assertion": "off",
      "react-refresh/only-export-components": "off",
    },
  },
  { files: ["*.js", "scripts/**"], ...tseslint.configs.disableTypeChecked },
  { files: ["scripts/**"], rules: { "no-console": "off" } }, // command-line tools print on purpose

  // 5. Task 02's structure rules: small files, small components
  {
    files: ["tasks/02-*/**/*.tsx", "solutions/02-*/**/*.tsx"],
    ignores: ["**/*.test.tsx"],
    rules: {
      "max-lines": ["error", { max: 90, skipBlankLines: true, skipComments: true }],
      "max-lines-per-function": ["error", { max: 50, skipBlankLines: true, skipComments: true }],
    },
  },

  // Last: turn off every rule that only argues about formatting. Prettier owns formatting
  prettier,
);
