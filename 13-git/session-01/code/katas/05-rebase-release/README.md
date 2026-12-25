# Kata 05: catch up with the team, then release

    node scripts/kata.mjs start 05-rebase-release
    cd sandbox/05-rebase-release

You're on `feature/wishlist-count` with two commits, already pushed for review. Meanwhile a teammate pushed two
commits to `main` on GitHub (`origin`). The team keeps `main` linear ("rebase and merge").

1. `git fetch` and look: `git log --graph --oneline --all`.
2. Rebase your branch onto `origin/main`. Your branch was pushed, so update it with `git push --force-with-lease`
   (never a plain `--force`).
3. Bring `main` up to date and fast-forward it to your branch (`git merge --ff-only`).
4. Release: change `VERSION` to `1.1.0`, commit, tag the commit `v1.1.0` with an **annotated** tag
   (`git tag -a v1.1.0 -m "…"`), and push `main` and the tag.
5. Delete the feature branch on GitHub and locally.

On real GitHub, steps 3–5 are the pull request's "Rebase and merge" button, "Delete branch", and `gh release create v1.1.0`.
