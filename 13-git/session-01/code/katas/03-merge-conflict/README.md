# Kata 03: branches, merging and a conflict

    node scripts/kata.mjs start 03-merge-conflict
    cd sandbox/03-merge-conflict

Two teammates worked on branches: `feature/freeship` (FREESHIP makes delivery free) and `feature/welcome10` (the
WELCOME10 coupon). `main` has moved on too. Release both.

1. Look first: `git log --graph --oneline --all`, `git diff main feature/freeship`.
2. Merge `feature/freeship` into `main`.
3. Merge `feature/welcome10`. It conflicts: both changed `delivery.js` and `test.mjs`. Open them, keep **both**
   features, remove the `<<<<<<<`, `=======` and `>>>>>>>` markers.
4. `node expected-test.mjs` must print `ok`. Then `git add` the files and `git commit` to finish the merge.
5. Delete the two merged branches (`git branch -d …`).

If a merge goes wrong, `git merge --abort` puts everything back as it was before it.
