# Homework: a style kit for ShopLite, and a code review

## Part A: give your ShopLite a style kit

Use this session's `code/` folder as the model:

1. **EditorConfig and Prettier**: `.editorconfig`, `.prettierrc.json`, `.prettierignore`; `npm run format` and
   `format:check`. Format the whole project in **one commit** of its own ("Format with Prettier"), so the formatting
   doesn't hide real changes in later diffs (list that commit in `.git-blame-ignore-revs`).
2. **ESLint 10** with a flat config: `@eslint/js`, `typescript-eslint` (type-checked), `eslint-plugin-react-hooks`
   (`recommended-latest`), `eslint-plugin-react-refresh` and `eslint-config-prettier` last. typescript-eslint needs
   TypeScript 6's API, so alias the packages the way this folder's `package.json` does:
   `"typescript": "npm:@typescript/typescript6@^6.0.2"` and `"@typescript/native": "npm:typescript@^7.1.2"` (`tsc` is
   still TypeScript 7). Keep oxlint too if you like it: it's fast, and its `jsx-a11y` rules catch accessibility
   mistakes.
3. **Fix every finding** (or turn a rule off in the config, with a comment saying why). `npm run lint` with no
   warnings.
4. **A pre-commit hook**: `husky` + `lint-staged` running Prettier and ESLint on staged files only.
5. **CONTRIBUTING.md**: your conventions in one page: naming, folders, where state lives (the table from the
   session), how to write a component, the checks to run before a pull request.

Hand in: the repository link, with `npm run format:check`, `npm run lint`, `npm run typecheck` and `npm test` passing.

## Part B: review a pull request

`pull-request.diff` is a teammate's first PR: "Recently viewed products" for ShopLite. It works on their machine.
Review it as you would on GitHub: copy `REVIEW-TEMPLATE.md` to `REVIEW.md` and write at least **10 comments**,
covering style, structure, state, performance, accessibility and security. Be specific and kind: say what's wrong,
why it matters, and what to do instead, with a code suggestion where it helps. Start with what's good about it.
