# Team workflows

## GitHub flow (this track's choice)

1. `main` is always releasable and protected: no direct pushes.
2. Every change starts as a short-lived branch from `main`: `feature/wishlist-count`, `fix/cart-total-rounding`.
3. Push it and open a **pull request** early; CI runs on every push.
4. A teammate reviews; the author answers and pushes fixes.
5. When CI is green and the review approves, merge (rebase-and-merge or squash keeps `main` linear) and delete the
   branch. Deploy from `main`; tag releases (`v1.1.0`).

## Trunk-based development

Everyone integrates into `main` at least daily, with very short branches or none, and unfinished work hidden behind
feature flags. It needs strong automated tests; it's how most large product teams work.

## Git flow (2010)

Long-lived `develop` and `main`, plus `feature/*`, `release/*` and `hotfix/*` branches. Designed for software
shipped in numbered versions to customers; heavy for websites deployed many times a day. Its author added a note in
2020 recommending simpler workflows for continuously delivered software.

## Commit messages: Conventional Commits

```text
feat(cart): show the wishlist count in the header
fix(checkout): round WELCOME10 to the nearest pound
docs: add the returns policy to the README
test(api): cover an order whose second line sold out
chore(deps): update vitest to 5.1.2
```

`type(scope): summary` in the imperative ("add", not "added"), 72 characters or fewer, a blank line, then a body
saying *why* if it isn't obvious. `feat` and `fix` can drive version numbers (semantic versioning: a `fix` is a patch,
a `feat` a minor version, a `BREAKING CHANGE:` footer a major one) and changelogs.

## Branch names

`feature/…`, `fix/…`, `docs/…`, `chore/…`, lowercase with dashes, optionally with the issue number:
`fix/123-cart-total-rounding`.
