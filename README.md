# Khang Nguyen — Portfolio

Static site. No build step: `index.html` loads `support.js`, the design-system files in `_ds/`, and images in `assets/`.

## Preview locally
```
cd portfolio-site
python3 -m http.server 8000
# open http://localhost:8000
```
(Opening index.html by double-click may block some files; use a local server.)

## Publish on GitHub Pages
1. Create a new public repo on github.com, e.g. `khang-portfolio` (or `<username>.github.io` for a root URL).
2. Upload everything inside this folder (Add file → Upload files → drag the contents, incl. `_ds`, `assets`, `.nojekyll`) → Commit.
3. Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / `(root)` → Save.
4. After ~1 minute the site is live at `https://<username>.github.io/khang-portfolio/`.

Or with git:
```
cd portfolio-site
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/<username>/khang-portfolio.git
git push -u origin main
```
