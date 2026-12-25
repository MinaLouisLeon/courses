# Kata 01: your first repository

    node scripts/kata.mjs start 01-first-repo
    cd sandbox/01-first-repo

The folder has a small project: a page, `package.json`, `src/delivery.js`, a `node_modules/` folder and a `.env`
file with a secret. Nothing is under version control yet.

1. Tell Git who you are, once per computer (skip if you've done it):
   `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`.
2. Make the folder a repository whose branch is called `main`.
3. Before the first commit, create `.gitignore` so `node_modules/` and `.env` are never committed.
4. Commit the project. Then add a `README.md` and commit it separately.
5. Use `git status` before every commit, and `git log --oneline` after.

Messages say what the commit does, in 10–72 characters ("Add the ShopLite starter page", not "update").

    node scripts/kata.mjs check 01-first-repo     (from the code folder)
