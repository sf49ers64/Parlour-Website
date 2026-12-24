# The Parlour Suite — Website

Official GitHub Pages showcase for the **Parlour** suite of classic offline Android tabletop games:

- **Parlour - Jigsaw** (`sf49ers64/Parlour-Jigsaw`)
- **Parlour - Solitaire** (`sf49ers64/Parlour-Solitaire`)
- **Parlour - Board Games** (`sf49ers64/Parlour-Games`)
- **Parlour - Casino** (`sf49ers64/Parlour-Casino`)
- **Parlour - Cards** (`sf49ers64/Parlour-Cards`)

Live site: **https://sf49ers64.github.io/Parlour-Website/**

## How it works

- Pure static HTML, CSS, and vanilla JavaScript — zero build tools required.
- Automatically fetches the latest release tag, release notes, APK file size, and direct signed `.apk` download link from the GitHub Releases API (with 15-minute `sessionStorage` caching and built-in fallback links).
- Features all four Parlour table finishes (*Emerald Baize*, *Crimson Velvet*, *Admiralty Navy*, *Walnut Study*) matching the Android apps.
- Deployed automatically to GitHub Pages via `.github/workflows/pages.yml` on every push to `main`.

## Adding a new Parlour game

1. Drop its launcher icon into `assets/icons/<slug>.png` and banner image into `assets/banners/<slug>.webp`.
2. Add one entry to `window.PARLOUR_GAMES` in `js/games-data.js`.
3. Push to `main` — GitHub Pages redeploys automatically in under a minute.
