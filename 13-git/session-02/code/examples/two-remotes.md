# One repository, several hosts

```bash
git remote -v                                       # what's configured
git remote add gitlab git@gitlab.com:<you>/shoplite.git
git push gitlab main --tags                         # send main and the tags to GitLab
git fetch --all                                     # read every remote
git log --oneline --graph --all                     # origin/main and gitlab/main side by side
git remote rename origin github                     # names are yours to choose
git remote set-url gitlab ssh://git@localhost:2224/<you>/shoplite.git   # point a remote elsewhere
git remote remove gitlab
```

**Push to both with one command:** a remote can have several push URLs.

```bash
git remote set-url --add --push origin git@github.com:<you>/shoplite.git
git remote set-url --add --push origin git@gitlab.com:<you>/shoplite.git
git push origin main                                # goes to both
```

**Move a repository to another host**, with every branch and tag:

```bash
git clone --mirror git@github.com:<you>/shoplite.git
cd shoplite.git
git push --mirror git@gitlab.com:<you>/shoplite.git
```

**Let the host do it:** GitLab's push mirroring (Settings → Repository → Mirroring repositories) copies every push to
GitHub automatically; GitHub has no built-in mirroring, but a workflow can push to GitLab after each run.
