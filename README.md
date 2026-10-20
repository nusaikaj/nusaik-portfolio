# Nusaik Portfolio V3.1 — Vercel deployment

Latest V3.1 with aligned project cards and fixed social links.

This is a static site. No npm install or build command is necessary.

## Upload to GitHub

Place the **contents of this folder** at the repository root, so `index.html` is at the root (not inside another nested folder).

## Connect to your existing Vercel project

1. In Vercel Dashboard, select your current portfolio project.
2. Go to Settings → Git and connect the GitHub repository containing these files if it is not already connected.
3. Ensure Framework Preset is Other, with build command unset and output root `.`.
4. Push changes to the project's production Git branch (often `main`). Vercel will deploy automatically.
5. Check Deployments for Ready and inspect homepage, case studies, Lab, resume, and external social links.

Do NOT import as a new Vercel project if your intention is to retain the old `nusaik-portfolio.vercel.app` URL. Connect/upload the files to that existing project's repository instead.

Important: Three project dashboard images are labeled illustrative concept mockups; browser labs are demonstrations and not deployed trained ML models. The original APIWatch screenshot is actual evidence.
