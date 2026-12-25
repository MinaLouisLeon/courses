# Task 01: your ShopLite on GitLab, over SSH, from Windows

Goal: one repository, two hosts. `origin` stays GitHub; a second remote, `gitlab`, holds the same history.

## 1. An SSH key (once per computer)

In **PowerShell** (Windows 10 and 11 include OpenSSH) or Git Bash:

```powershell
ssh-keygen -t ed25519 -C "you@example.com"      # Enter for the default file; choose a passphrase
```

This makes `C:\Users\<you>\.ssh\id_ed25519` (private: never share it) and `id_ed25519.pub` (public: give it to GitLab).

So you type the passphrase once per session, start the SSH agent. PowerShell **as administrator**, once:

```powershell
Get-Service ssh-agent | Set-Service -StartupType Automatic
Start-Service ssh-agent
```

Then, as yourself: `ssh-add $env:USERPROFILE\.ssh\id_ed25519`. To make Git use Windows' OpenSSH (and so this agent):
`git config --global core.sshCommand "C:/Windows/System32/OpenSSH/ssh.exe"`.

## 2. Give GitLab the public key

`Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub | Set-Clipboard` (Git Bash: `clip < ~/.ssh/id_ed25519.pub`),
then GitLab.com → your avatar → **Preferences → SSH Keys → Add new key**, paste, set an expiry date.

Test: `ssh -T git@gitlab.com` → "Welcome to GitLab, @you!" (the first time, check the fingerprint against GitLab's
documentation and answer `yes`).

## 3. A project and a second remote

GitLab.com → **New project → Create blank project**: `shoplite`, Private, *without* a README (the history comes
from your computer). Then, in your ShopLite folder:

```bash
git remote add gitlab git@gitlab.com:<you>/shoplite.git
git remote -v                                    # origin → GitHub, gitlab → GitLab
git push -u gitlab main
git push gitlab --tags
```

From now on `git push` sends to `origin`, and `git push gitlab main` updates GitLab. (Or let GitLab pull from GitHub
by itself: Settings → Repository → Mirroring repositories, direction Pull. Pull mirroring is a paid feature on
GitLab.com; push mirroring from GitLab to GitHub is free.)

## Check

```bash
node scripts/check-remotes.mjs C:\path\to\shoplite
```
