# Hosting your site

A static site (HTML, CSS, JavaScript, images) can be hosted **for free**. Three good options:

## Option 1: GitHub Pages

1. Create a free account on github.com.
2. New repository → name it `my-site` → **Public** → Create.
3. *Add file → Upload files* → drag in your site files (`index.html` must be at the top level) → Commit.
4. *Settings → Pages* → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save.
5. After a minute your site is live at `https://<username>.github.io/my-site/`.

You'll learn to push with Git from VS Code in the Git course; uploading in the browser is fine for now.

## Option 2: Netlify Drop

1. Go to **app.netlify.com/drop**.
2. Drag your site **folder** onto the page.
3. You get a live URL immediately. Create a free account to keep it and choose a name.

## Option 3: Vercel

Sign in with GitHub, *Add New → Project*, import your repository, Deploy. Every change you push redeploys.

## Before you publish: checklist

- [ ] The home page is called `index.html`
- [ ] File names are lowercase with no spaces
- [ ] Every link and image path is **relative** and works (paths are case-sensitive on servers!)
- [ ] Every page passes the validator
- [ ] Every page has a real `<title>` and `<meta name="description">`
- [ ] Images are compressed (WebP/AVIF, sensible sizes)
- [ ] Lighthouse accessibility score checked
- [ ] No private information in the files (they are public!)

## Your own domain

You can buy a domain (for example `myname.com`) from a registrar and point it at GitHub Pages, Netlify or Vercel.
Each host has a "Custom domain" setting with step-by-step instructions. HTTPS certificates are free and automatic.
