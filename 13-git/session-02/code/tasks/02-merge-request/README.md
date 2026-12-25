# Task 02: a merge request with a pipeline

GitLab's pull request is called a **merge request** (MR). Do one end to end, on the GitLab copy of your ShopLite.

1. **Pipeline first.** Your ShopLite has `.gitlab-ci.yml` from milestone 9. Pushing `main` in task 01 started a
   pipeline: **Build → Pipelines**. If GitLab asks you to verify your account before using its runners, do so (it's
   GitLab.com's protection against crypto-mining abuse).
2. **An issue.** **Plan → Issues → New issue**, template *Feature*: "Show the delivery days next to the fee on the cart
   page". Note its number, `#1`.
3. **A branch, commits, a push.** `git switch -c feature/1-delivery-days`, change the cart page, commit in Conventional
   Commits (`feat(cart): show the delivery days next to the fee`), then
   `git push -u gitlab feature/1-delivery-days`. Git prints a link to create the MR; or use `glab mr create --fill`.
4. **The MR.** Template *Default*, description with `Closes #1`. Watch the pipeline on the MR: `commits`, `shop`,
   `api`, `trace`, `images`. Coverage appears on the MR.
5. **Review.** Comment on a line in **Changes**; resolve the thread. (On the Free tier, approvals are optional; set
   **Settings → Merge requests → Merge checks: Pipelines must succeed** so a red MR can't be merged.)
6. **Merge** with "Delete source branch" ticked. Issue #1 closes itself. Pull: `git switch main && git pull gitlab main`.

Hand in the MR's link and a screenshot of its green pipeline.
