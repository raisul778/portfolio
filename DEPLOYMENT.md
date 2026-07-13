# Deployment Guide — GitHub Pages

Deploy this portfolio for free on GitHub Pages in a few minutes.

## Option A: New repository

1. **Create a repository**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `portfolio` (or anything you like)
   - Set it to **Public**
   - Click **Create repository**

2. **Upload the files**
   - On the new repo page, click **uploading an existing file**
   - Drag in the entire contents of this `portfolio/` folder (`index.html`, `assets/`, `README.md`, etc.)
   - Commit the changes

   *Or via Git command line:*
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/raisul778/portfolio.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - In the repository, go to **Settings → Pages**
   - Under **Source**, select **Deploy from a branch**
   - Branch: `main`, Folder: `/ (root)`
   - Click **Save**

4. **Visit your site**
   - After 1–2 minutes, your site will be live at:
     `https://raisul778.github.io/portfolio/`

## Option B: User/profile site (yourusername.github.io)

If you want your portfolio at the root domain `https://raisul778.github.io/` (no `/portfolio` path):

1. Create a repository named **exactly**: `raisul778.github.io`
2. Upload the same files to that repository
3. GitHub Pages will auto-deploy it — no need to enable it manually
4. Visit `https://raisul778.github.io/`

## Updating the site later

Any time you push new commits to the `main` branch, GitHub Pages automatically rebuilds and redeploys — usually within 1–2 minutes.

```bash
git add .
git commit -m "Update portfolio content"
git push
```

## Custom Domain (optional)

1. Buy a domain (e.g. from Namecheap, GoDaddy)
2. In your repo: **Settings → Pages → Custom domain** → enter your domain
3. At your domain registrar, add a `CNAME` record pointing to `raisul778.github.io`
4. Wait for DNS propagation (up to 24 hours), then enable **Enforce HTTPS** in the Pages settings

## Troubleshooting

- **404 error**: Make sure `index.html` is in the root of the repository (not inside a subfolder).
- **Images not loading**: Check that file paths in `index.html` are relative (`assets/images/...`) not absolute.
- **Changes not showing**: Hard-refresh your browser (`Ctrl+Shift+R`) — GitHub Pages can cache for a few minutes.
