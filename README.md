# Prabhakaran T — Portfolio

A white-background, single-page React portfolio built from resume content,
with a profile photo, contact icons, skills grid, work experience, education,
and a downloadable resume PDF.

## Run locally

```bash
npm install
npm start
```

Opens at http://localhost:3000.

## Build for production

```bash
npm run build
```

Outputs static files to `build/`.

## Deploy to Vercel (same as your existing site)

This project is a standard Create React App, so it deploys to Vercel exactly
like your current site:

```bash
npm install -g vercel   # if not already installed
vercel
```

Or connect this repo to Vercel via the dashboard — it auto-detects CRA,
runs `npm run build`, and serves the `build/` folder. No config changes
needed.

## Editing content

All resume content lives in one place:

```
src/data/resume.js
```

- `profile` — name, contact details, WhatsApp, LinkedIn, GitHub
- `skillLayers` — skills grouped by category
- `experience` — jobs and projects, each with a `projectUrl` (currently `#` placeholders — replace with real links)
- `education` — array, add more entries as needed
- `certifications` — empty array; add `{ name, issuer, date }` objects here once you have real certificates to list
- `strengths` — soft skills tags

## Updating your photo

Replace `src/assets/portrait.png` with a higher-resolution version of your
photo for the sharpest result — the current one was cropped from a screenshot,
so a native photo file will look noticeably crisper.

## Updating the downloadable resume PDF

The "Download Resume" button serves `public/resume.pdf`. To update it,
replace that file with a new PDF of the same name.

## Known placeholders to replace

- `profile.github` and `profile.githubLabel` — placeholder GitHub URL
- Each project's `projectUrl` — currently `#`, replace with real demo/repo links

