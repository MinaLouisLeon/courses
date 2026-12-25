# Kata 04: undo safely

    node scripts/kata.mjs start 04-undo
    cd sandbox/04-undo

This clone has a remote, `origin`, standing in for GitHub (`sandbox/04-undo-github.git`). Three commits are already
pushed; two more are only on your computer. Three things went wrong:

1. A pushed commit, "Show prices in US dollars", must be undone. Teammates may already have it, so **don't rewrite
   history**: make a new commit that reverses it.
2. Your last commit, "wip", also committed `.env`, which holds a password. It isn't pushed yet, so you can fix that
   commit: stop tracking `.env` (keep the file), add it to `.gitignore`, and amend the commit.
3. While amending, give it a real message ("Add a message form to the contact page").

Then push `main`. Useful: `git log --oneline origin/main..main` (not pushed yet), `git revert`, `git rm --cached`,
`git commit --amend`, `git reflog` (if you get lost: every position HEAD had, so nothing is really lost).

A secret that **was** pushed must be treated as leaked: change the password first, then clean the history.
