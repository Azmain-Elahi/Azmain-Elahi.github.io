# Azmain Elahi — portfolio

The site uses a dependency-free Node.js 22+ static generator. It builds the homepage, work index, four case studies, printable CV and custom 404 in `dist/`.

## Local preview

Run from the project directory.

```powershell
npm.cmd run build
npm.cmd test
npm.cmd run dev
```

Open http://127.0.0.1:4321/ and rebuild after editing the source. With the server running, use `npm.cmd run check -- --http` in a second terminal to verify the output and routes. Use `npm.cmd run check` for the static checks alone.

## Content and presentation

- `src/data/content.mjs` supplies identity, roles, dates, links, projects, results, skills and recognition. Project IDs also anchor old links and the work index.
- `src/components.mjs` renders the homepage, index and common navigation. Edit case-study prose in `src/case-studies.mjs` and the original project figures in `src/figures.mjs`.
- `src/logo.mjs` renders the inline wordmark and navigation monogram from the supplied SVG outlines. `src/ribbon.js` adds pointer movement and replay on the homepage. The static logo remains visible without JavaScript and with reduced motion.
- `src/themes.css` defines the base colors and motion preferences. `src/styles.css` handles shared layout and print styling. `src/emerald.css` applies the Emerald & Lime dark theme and sets glass intensity to 35%. The homepage alone loads the embedded ribbon from `public/assets/emerald-ribbon.css` and the light theme's Jamuna print from `public/azmain-art/`.
- The locally served fonts and their licenses are in `public/assets/`.
- `src/cv.mjs` generates the printable CV from public information. When its content changes the build prints the expected versioned PDF path under `output/pdf/`. Use the CV’s print action with A4 paper and browser headers and footers disabled. Check the exported text, links and metadata for private details before saving a reviewed version at that path. Rebuild to enable its download. The printable page stays available between exports.

## Publishing

Live at https://azmain-elahi.github.io/. Every push to `main` builds, tests and deploys the site through `.github/workflows/deploy.yml`. That build sets `SITE_ORIGIN`, which adds canonical links and allows search indexing. Local builds stay unindexed.
