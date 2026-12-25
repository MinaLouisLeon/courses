# Homework: ShopLite's team workflow on GitHub

Your ShopLite repository (Courses 08–12) gets the workflow a team would use. Work only through branches and pull
requests from step 3 on: no direct pushes to `main`.

1. **Housekeeping on `main`.** Add `.gitattributes` (from `examples/gitattributes.txt`) and check `.gitignore` against
   `examples/gitignore-node.txt`. Run `git add --renormalize .` and commit the line-ending fix on its own.
2. **Protect `main`.** Settings → Rules → Rulesets: require a pull request with one approval (or none, if you work
   alone), require the CI check from Course 12, block force pushes and deletion.
3. **Contribution files** (on a branch `docs/contributing`, merged through a pull request):
   - `CONTRIBUTING.md`: how to set up, branch names, Conventional Commits, how a pull request is reviewed and merged.
   - `.github/pull_request_template.md`: what changed, why, the acceptance criteria it covers (CHK-…), how it was
     tested, a checklist.
   - `.github/ISSUE_TEMPLATE/bug_report.yml` and `feature_request.yml` (an issue form; the feature form asks for the
     user story and acceptance criteria in Given/When/Then).
4. **A feature, the whole way.** Open an issue ("Show the number of items in the wishlist in the header"), create
   `feature/<issue>-wishlist-count`, commit in small Conventional Commits (`feat(header): …`, `test(header): …`),
   push, open a pull request that says `Closes #<issue>`, wait for CI, review it yourself (or swap with a classmate),
   and **rebase and merge**. The issue closes by itself.
5. **Release.** Add `CHANGELOG.md` (newest first), tag `v1.0.0` (annotated) on `main`, push the tag and create a
   GitHub release: `gh release create v1.0.0 --generate-notes`.

Hand in the repository link, the merged pull request's link, and the release's link. The reference is the course's
`shoplite/` (milestone 9, part 2): `CONTRIBUTING.md`, `.github/` and `scripts/check-commits.mjs`.
