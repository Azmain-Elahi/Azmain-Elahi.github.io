import { access, cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { profile, bkash } from '../src/data/content.mjs';
import { escape, header, footer, home, workIndex, viewer, arrow } from '../src/components.mjs';
import { cases, caseStudy } from '../src/case-studies.mjs';
import { cvContent, cvPage } from '../src/cv.mjs';

// Only the owner-confirmed public origin belongs in canonical links.
const origin = process.env.SITE_ORIGIN ? new URL(process.env.SITE_ORIGIN).origin : '';
if (origin && (!origin.startsWith('https://') || /localhost|127\.0\.0\.1|\[::1\]/i.test(origin))) {
  throw new Error('SITE_ORIGIN must be a public HTTPS origin.');
}

await mkdir('dist/assets', { recursive: true });
await cp('public/assets', 'dist/assets', { recursive: true });
await cp('public/azmain-art', 'dist/azmain-art', { recursive: true });
for (const asset of ['styles.css', 'themes.css', 'emerald.css', 'site.js', 'theme-init.js', 'appearance.js', 'ribbon.js', 'bkash.css', 'bkash.js']) {
  await cp(`src/${asset}`, `dist/assets/${asset}`);
}
await access(`public${profile.portrait}`);

const routes = [];
function layout(path, title, description, body) {
  const canonical = origin && path !== '/404.html' ? origin + path : '';
  const shareImage = origin + '/assets/social.png';
  const heroStyle = path === '/' ? `
  <link rel="stylesheet" href="/azmain-art/azmain-hero.css">
  <link rel="stylesheet" href="/assets/emerald-ribbon.css">` : '';
  return `<!doctype html>
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f8f8f5">
  ${canonical ? '' : '<meta name="robots" content="noindex, nofollow">'}
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  ${canonical ? `<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${profile.name}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:image" content="${shareImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${profile.name} — ${escape(profile.focus)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/manrope.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/plex-mono.woff2" as="font" type="font/woff2" crossorigin>
  <script src="/assets/theme-init.js"></script>
  <link rel="stylesheet" href="/assets/themes.css">
  <link rel="stylesheet" href="/assets/styles.css">${heroStyle}
  ${path === '/' || path === bkash.url ? '<link rel="stylesheet" href="/assets/bkash.css">' : ''}
  <link rel="stylesheet" href="/assets/emerald.css" media="screen">
  <script src="/assets/appearance.js" defer></script>
  <script src="/assets/site.js" defer></script>
  ${path === bkash.url ? '<script src="/assets/bkash.js" defer></script>' : ''}
  ${path === '/' ? '<script src="/assets/ribbon.js" defer></script>' : ''}
</head>
<body>
  ${header(path)}
  <main id="main" tabindex="-1">${body}</main>
  ${footer()}
  ${body.includes('data-zoom-content') ? viewer() : ''}
</body>
</html>
`;
}

async function page(path, title, description, body) {
  const output = path === '/404.html' ? 'dist/404.html' : `dist${path}index.html`;
  await mkdir(output.slice(0, output.lastIndexOf('/')), { recursive: true });
  const html = layout(path, title, description, body).replace(/^[ \t]+$/gm, '');
  await writeFile(output, html);
  if (path !== '/404.html') routes.push(path);
}

await page('/', `${profile.name} — ${profile.focus}`,
  `Final-year CSE student at ${profile.university} in Dhaka. Explore my software engineering, computer vision and computational biology projects.`, home());

await page('/work/', `All work — ${profile.name}`,
  `Explore software, machine learning and research projects by ${profile.name}, including LabLink and explainable ultrasound classification.`, workIndex());

for (const study of cases) {
  await page(study.project.url, `${study.project.name} — ${profile.name}`, study.intro, caseStudy(study));
}

// A content change automatically retires the old download. The HTML CV is always printable.
const cv = cvContent();
const version = createHash('sha256').update(cv).digest('hex').slice(0, 12);
const file = `output/pdf/Azmain-Elahi-CV-${version}.pdf`;
const pdfPath = '/Azmain-Elahi-CV.pdf';
const hasPDF = existsSync(file);
if (hasPDF) {
  const bytes = await readFile(file);
  if (!bytes.subarray(0, 5).equals(Buffer.from('%PDF-'))) throw new Error('Invalid CV PDF.');
  await writeFile('dist' + pdfPath, bytes);
} else {
  await rm('dist' + pdfPath, { force: true });
  console.log(`Printable CV built. Optional matching PDF: ${file}`);
}
await page(profile.cv, `CV — ${profile.name}`,
  `Education, project leadership, research, technical skills and recognition for ${profile.name}.`,
  cvPage(cv, hasPDF ? pdfPath : null));

await page('/404.html', `Page not found — ${profile.name}`, `Return to ${profile.name}’s portfolio or browse all projects.`,
  `<section class="container not-found"><p class="field">Error 404</p><h1>Page not found</h1>
    <p>This address doesn’t match a page in my portfolio.</p>
    <div class="actions"><a class="button primary" href="/">Back to home ${arrow}</a>
    <a class="button" href="/work/">View all work</a></div></section>`);

const urls = origin ? routes.map(path => `<url><loc>${origin}${path}</loc></url>`).join('') : '';
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>
`);
// Only a build with a public origin invites search engines.
const robots = ['User-agent: *', origin ? 'Allow: /' : 'Disallow: /'];
if (origin) robots.push(`Sitemap: ${origin}/sitemap.xml`);
await writeFile('dist/robots.txt', robots.join('\n') + '\n');
console.log(`Built ${routes.length} static pages + 404. No runtime dependencies.`);
