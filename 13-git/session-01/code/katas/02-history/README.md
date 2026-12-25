# Kata 02: read the history

    node scripts/kata.mjs start 02-history
    cd sandbox/02-history

A teammate's repository with nine commits by three people. Something broke: `node test.mjs` fails. Answer the four
questions in `ANSWERS.md` using Git, without opening the files in an editor to guess.

| Question | Commands that help |
|---|---|
| 1. Which commit raised the fees to 60 and 85 EGP? | `git log --oneline -- delivery.js`, `git show <hash>`, `git log -S "NEAR_FEE = 60"` |
| 2. Who wrote the `FREE_FROM = 1000` line as it is now? | `git blame delivery.js` |
| 3. Which is the first commit where the test fails? | `git bisect start`, `git bisect bad`, `git bisect good <first>`, `git bisect run node test.mjs`, then `git bisect reset` |
| 4. How many commits changed `delivery.js`? | `git log --oneline -- delivery.js` |

Also try `git log --graph --oneline --all`, `git diff HEAD~3 HEAD -- delivery.js` and `git show HEAD~2:README.md`.
Write the answers in `ANSWERS.md` (you don't need to commit it), then check.
