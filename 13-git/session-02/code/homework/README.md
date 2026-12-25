# Homework: ShopLite on GitHub and GitLab

1. **Both hosts.** Finish task 01 if you haven't: your ShopLite on GitHub (`origin`) and GitLab (`gitlab`), same
   `main`, same tags, `node scripts/check-remotes.mjs` passing.
2. **Green on both.** The milestone 9 pipeline must pass on GitHub Actions *and* GitLab CI. Compare the two files
   (`.github/workflows/ci.yml`, `.gitlab-ci.yml`) and write `docs/ci-comparison.md`: one table mapping each GitHub
   Actions idea to GitLab's (workflow/pipeline, job, step/script, `needs`, cache, artifacts, triggers, secrets), and
   three sentences on which you found clearer and why.
3. **One feature, the GitLab way.** An issue from the *Feature* template, a branch, Conventional Commits, a merge
   request from the *Default* template that closes the issue, a green pipeline, a review thread resolved, merged with
   the source branch deleted (task 02). Then push the same `main` to GitHub so both hosts agree.
4. **Choose for a client.** A 12-person company in Alexandria builds software for a bank that requires the source
   code to stay on its own servers. Its project managers already use Jira. In `docs/hosting-choice.md`, recommend
   GitHub, GitLab or Bitbucket (cloud or self-managed), in half a page: the requirement that decides it, the cost of
   the free tiers at 12 users, and what they'd lose with each alternative.

Hand in both repository links, the merge request's link, and the two documents.
