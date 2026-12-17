# SithumSec — Security-First Software, POS & Web Studio

Portfolio and service storefront for **Sithum Sanjana** (`sithum5433`), showcasing custom POS systems, enterprise web applications, high-speed websites, and cyber security tools.

## Features
- **macOS-Style Services Dock** (`js/dock.js`, `css/dock.css`) — mouse-driven horizontal scrolling and proximity magnification.
- **Security-First Design** — strict Content Security Policy (CSP), zero third-party scripts or trackers, `rel="noopener noreferrer"` on external links, and `.well-known/security.txt`.
- **Filterable GitHub Projects** (`js/projects.js`, `js/data.js`) — Software & POS vs. Cyber Security tools.
- **GitHub Pages Ready** — relative asset paths + automated `.github/workflows/deploy.yml`.

## Deploy to a New GitHub Repo

1. Create a new repository on GitHub (e.g. `sithumsec-studio`).
2. Push this folder to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial SithumSec studio site"
   git branch -M main
   git remote add origin https://github.com/sithum5433/sithumsec-studio.git
   git push -u origin main
   ```
3. In your GitHub repo go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Your site will auto-deploy to `https://sithum5433.github.io/sithumsec-studio/`.
