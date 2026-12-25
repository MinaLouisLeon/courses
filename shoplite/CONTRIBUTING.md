# Contributing to ShopLite

## Set up

```bash
git clone <your fork or the repository>
cd shoplite
npm ci && npm ci --prefix api
cp api/.env.example api/.env        # then set JWT_SECRET
npm run ci                          # lint, types, spec check, coverage, Jest, trace: all green before you start
```

Or the whole stack in Docker: `docker compose up -d --build --wait` (see the README).

## How a change gets in

`main` is protected: every change arrives through a pull request with green CI. We follow **GitHub flow**.

1. **An issue first**, for anything bigger than a typo: a bug report or a feature request (the templates ask for the
   user story and the acceptance criteria). Agree on it before writing code.
2. **A branch from an up-to-date `main`**, named `type/<issue>-short-description`:
   `feature/42-wishlist-count`, `fix/57-welcome10-rounding`, `docs/contributing`.
3. **Small commits in Conventional Commits** (below). Run `npm run ci` before pushing.
4. **Push and open a pull request** (`gh pr create --fill`) that says `Closes #42`. Fill in the template: what, why,
   which acceptance criteria (CHK-…), how you tested it. Draft pull requests are welcome early.
5. **Review.** At least one approval. Reviewers label comments *blocking*, *suggestion*, *nit* or *question*
   (Course 10). The author resolves every comment, by changing the code or by answering.
6. **Keep up to date by rebasing**: `git fetch && git rebase origin/main`, then `git push --force-with-lease`. Never
   rebase or force-push `main`, or a branch someone else is working on.
7. **Rebase and merge** when CI is green and the review approves, then delete the branch. `main` stays a straight line.

A requirement changes? Change `docs/requirements/` in the same pull request as the code and its tests, and keep the
criterion IDs in the test names (`npm run trace`).

## Commit messages: Conventional Commits

```text
type(scope): summary in the imperative, lower case, no full stop, 72 characters at most

Optional body: why the change was needed, what it affects. Wrap at 72.

Closes #42
```

| Type | For | Example |
|---|---|---|
| `feat` | A new behaviour for users | `feat(header): show the wishlist count` |
| `fix` | A bug fix | `fix(checkout): round WELCOME10 to the nearest pound` |
| `docs` | Documentation only | `docs(requirements): add CHK-16 for gift wrapping` |
| `test` | Tests only | `test(api): cover an order whose second line sold out` |
| `refactor` | Code change with no behaviour change | `refactor(cart): use a Set for the near governorates` |
| `perf`, `style`, `build`, `ci`, `chore`, `revert` | Speed, formatting, build, pipeline, maintenance, reverts | `ci: cache the MongoDB binary` |

A breaking change gets a `!` and a footer: `feat(api)!: rename /api/orders/mine` + `BREAKING CHANGE: …`.
CI checks every pull request's messages with `node scripts/check-commits.mjs origin/main..HEAD`. To fix messages
before merging: `git rebase -i origin/main`, mark the commits `reword`, save, edit, then `git push --force-with-lease`.

## Releases

`main` is always releasable. A release is an annotated tag on `main` (`git tag -a v1.2.0 -m "…"`, then
`git push origin v1.2.0`) and a GitHub release (`gh release create v1.2.0 --generate-notes`). Versions follow semantic
versioning: `fix` → patch, `feat` → minor, a breaking change → major. Record each release in `CHANGELOG.md`.

## Code style

Prettier and the linters decide formatting (Course 10). Names, structure and state are what reviews are for.
