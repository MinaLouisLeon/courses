# Kata solutions

One way to solve each kata (there are others: the checker only looks at the result). Run from inside the sandbox
folder. `node scripts/selftest.mjs` runs these same steps automatically.

## 01-first-repo

```bash
git init -b main
git config --global user.name "Your Name"            # once per computer
git config --global user.email "you@example.com"
printf "node_modules/\n.env\n" > .gitignore           # PowerShell: Set-Content .gitignore "node_modules/", ".env"
git status                                            # node_modules and .env don't appear
git add .
git commit -m "Add the ShopLite starter: page, package and delivery rules"
echo "# ShopLite mini" > README.md
git add README.md
git commit -m "Add a README"
```

## 02-history

```bash
git log --oneline -- delivery.js                      # 5 lines → question 4; "Raise delivery fees…" → question 1
git blame delivery.js                                 # the FREE_FROM line: Salma Adel → question 2
git bisect start
git bisect bad                                        # HEAD fails
git bisect good $(git rev-list --max-parents=0 HEAD)  # the first commit worked (works in Git Bash and PowerShell)
git bisect run node test.mjs                          # "… is the first bad commit": Use a Set… → question 3
git bisect reset
```

The bug: "Use a Set for the near governorates" also changed `>=` to `>`, so 1,000 EGP is no longer free. A
refactoring commit that changes behaviour is the hardest kind to spot in review.

## 03-merge-conflict

```bash
git merge feature/freeship                            # a merge commit: main had moved on
git merge feature/welcome10                           # CONFLICT in delivery.js and test.mjs
# edit both files: keep the FREESHIP line in deliveryFee AND the couponDiscount export; keep all three checks
node expected-test.mjs                                # ok
git add delivery.js test.mjs
git commit                                            # concludes the merge
git branch -d feature/freeship feature/welcome10
```

## 04-undo

```bash
git log --oneline origin/main..main                   # the two unpushed commits
git rm --cached .env                                  # stop tracking it, keep the file
echo .env >> .gitignore
git add .gitignore
git commit --amend -m "Add a message form to the contact page"
git log --oneline --grep "US dollars"                 # find the pushed commit
git revert <hash>                                     # a new commit that undoes it
git push
```

## 05-rebase-release

```bash
git fetch
git rebase origin/main                                # your 2 commits now sit on top of the teammate's
git push --force-with-lease                           # update the pushed branch safely
git switch main
git merge --ff-only origin/main
git merge --ff-only feature/wishlist-count
echo 1.1.0 > VERSION
git commit -am "Release 1.1.0"
git tag -a v1.1.0 -m "ShopLite 1.1.0: the wishlist count"
git push origin main v1.1.0
git push origin --delete feature/wishlist-count
git branch -d feature/wishlist-count
```
